"use client";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "./use-user";
import { useEffect, useState } from "react";
import { Subscription } from "@/types/database.types";

export function useSubscription() {
  const { user } = useUser();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    createClient()
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .eq("status", "active")
      .single()
      .then((res) => {
        setSubscription(res.data);
        setLoading(false);
      });
  }, [user]);

  const isActive =
    subscription?.status === "active" || subscription?.status === "trialing";

  return { subscription, isActive, loading };
}
