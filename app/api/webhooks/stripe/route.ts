import { stripe } from "@/lib/stripe/client";
import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import Stripe from "stripe";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const relevantEvents = new Set([
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
]);

export async function POST(req: Request) {
  const body = await req.text();
  const sig = (await headers()).get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(`Webhook Error: ${message}`, { status: 400 });
  }

  if (relevantEvents.has(event.type)) {
    const sub = event.data.object as Stripe.Subscription;

    const { data: customer } = await supabaseAdmin
      .from("customers")
      .select("id")
      .eq("stripe_customer_id", sub.customer as string)
      .single();

    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }

    await supabaseAdmin.from("subscriptions").upsert({
      id: sub.id,
      user_id: customer.id,
      status: sub.status,
      price_id: sub.items.data[0]?.price.id,
      quantity: sub.items.data[0]?.quantity,
      cancel_at_period_end: sub.cancel_at_period_end,
      current_period_start: new Date(
        sub.current_period_start * 1000
      ).toISOString(),
      current_period_end: new Date(
        sub.current_period_end * 1000
      ).toISOString(),
      updated_at: new Date().toISOString(),
    });
  }

  return new Response("OK", { status: 200 });
}
