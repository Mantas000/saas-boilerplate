export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  email: string | null;
  created_at: string;
}

export interface Customer {
  id: string;
  stripe_customer_id: string | null;
}

export interface Subscription {
  id: string;
  user_id: string;
  status: string;
  price_id: string | null;
  quantity: number | null;
  cancel_at_period_end: boolean;
  current_period_start: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at">;
        Update: Partial<Omit<Profile, "id">>;
      };
      customers: {
        Row: Customer;
        Insert: Customer;
        Update: Partial<Customer>;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Omit<Subscription, "created_at" | "updated_at">;
        Update: Partial<Omit<Subscription, "id">>;
      };
    };
  };
}
