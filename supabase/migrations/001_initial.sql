-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  email text,
  created_at timestamptz default now()
);

-- Customers (links user to Stripe)
create table public.customers (
  id uuid references auth.users on delete cascade primary key,
  stripe_customer_id text unique
);

-- Subscriptions (synced via Stripe webhooks)
create table public.subscriptions (
  id text primary key,
  user_id uuid references auth.users on delete cascade,
  status text,
  price_id text,
  quantity integer,
  cancel_at_period_end boolean,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.subscriptions enable row level security;

-- Policies
create policy "View own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "View own subscription" on public.subscriptions
  for select using (auth.uid() = user_id);

-- Auto-create profile on signup
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
