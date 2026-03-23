import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user?.id)
    .in("status", ["active", "trialing"])
    .single();

  const isPro = !!subscription;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-zinc-500 mt-1">
          Welcome back, {user?.user_metadata?.full_name || "there"}!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Plan</CardTitle>
            <Badge variant={isPro ? "default" : "secondary"}>
              {isPro ? "Pro" : "Free"}
            </Badge>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{isPro ? "$19/mo" : "$0/mo"}</p>
            <p className="text-xs text-zinc-500 mt-1">
              {isPro
                ? `Renews ${new Date(subscription.current_period_end).toLocaleDateString()}`
                : "Upgrade for more features"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">0 / {isPro ? "∞" : "100"}</p>
            <p className="text-xs text-zinc-500 mt-1">API calls this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">Active</p>
            <p className="text-xs text-zinc-500 mt-1">All systems operational</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
            <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <span className="text-green-600 dark:text-green-400">✓</span>
            </div>
            <div>
              <p className="font-medium">Account created</p>
              <p className="text-sm text-zinc-500">
                Your account is set up and ready to go
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
            <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <span className="text-zinc-400">2</span>
            </div>
            <div>
              <p className="font-medium">Configure your first project</p>
              <p className="text-sm text-zinc-500">
                Set up your project settings and preferences
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
            <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <span className="text-zinc-400">3</span>
            </div>
            <div>
              <p className="font-medium">Invite your team</p>
              <p className="text-sm text-zinc-500">
                Collaborate with others on your projects
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
