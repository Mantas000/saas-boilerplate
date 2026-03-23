import { createClient } from "@/lib/supabase/server";
import { createPortalSession, createCheckoutSession } from "@/lib/stripe/helpers";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function BillingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user?.id)
    .in("status", ["active", "trialing"])
    .single();

  const isPro = !!subscription;

  async function handleManageBilling() {
    "use server";
    const session = await createPortalSession();
    redirect(session.url);
  }

  async function handleUpgrade() {
    "use server";
    const session = await createCheckoutSession(process.env.STRIPE_PRO_PRICE_ID!);
    redirect(session.url!);
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Billing</h1>
        <p className="text-zinc-500 mt-1">Manage your subscription and billing</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                {isPro ? "You're on the Pro plan" : "You're on the Free plan"}
              </CardDescription>
            </div>
            <Badge variant={isPro ? "default" : "secondary"} className="text-sm">
              {isPro ? "Pro" : "Free"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{isPro ? "$19" : "$0"}</span>
            <span className="text-zinc-500">/month</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>{isPro ? "Unlimited" : "100"} API calls/month</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>{isPro ? "Priority" : "Standard"} support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={isPro ? "text-green-600" : "text-zinc-400"}>
                {isPro ? "✓" : "✗"}
              </span>
              <span className={isPro ? "" : "text-zinc-400"}>
                Advanced analytics
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={isPro ? "text-green-600" : "text-zinc-400"}>
                {isPro ? "✓" : "✗"}
              </span>
              <span className={isPro ? "" : "text-zinc-400"}>
                Team collaboration
              </span>
            </div>
          </div>

          {isPro ? (
            <div className="space-y-4">
              <div className="text-sm text-zinc-500">
                Your subscription renews on{" "}
                <strong>
                  {new Date(subscription.current_period_end).toLocaleDateString()}
                </strong>
              </div>
              <form action={handleManageBilling}>
                <Button variant="outline">Manage Subscription</Button>
              </form>
            </div>
          ) : (
            <form action={handleUpgrade}>
              <Button className="w-full">Upgrade to Pro</Button>
            </form>
          )}
        </CardContent>
      </Card>

      {isPro && (
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>View your past invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleManageBilling}>
              <Button variant="outline">View Invoices in Stripe</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
