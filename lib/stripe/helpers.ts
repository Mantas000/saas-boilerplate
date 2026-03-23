import { stripe } from "./client";
import { createClient } from "@/lib/supabase/server";

export async function getOrCreateCustomer() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: existing } = await supabase
    .from("customers")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .single();

  if (existing?.stripe_customer_id) return existing.stripe_customer_id;

  const customer = await stripe.customers.create({
    email: user.email,
    metadata: { supabase_user_id: user.id },
  });

  await supabase.from("customers").upsert({
    id: user.id,
    stripe_customer_id: customer.id,
  });
  return customer.id;
}

export async function createCheckoutSession(priceId: string) {
  const customerId = await getOrCreateCustomer();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  return stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: appUrl + "/dashboard?success=true",
    cancel_url: appUrl + "/pricing",
  });
}

export async function createPortalSession() {
  const customerId = await getOrCreateCustomer();
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url:
      process.env.NEXT_PUBLIC_APP_URL + "/dashboard/settings/billing",
  });
}
