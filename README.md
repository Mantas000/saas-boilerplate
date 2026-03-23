# SaaS Boilerplate

A modern SaaS starter built with Next.js 16, Supabase, Stripe, and Resend.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (Email + OAuth)
- **Payments:** Stripe
- **Email:** Resend
- **Styling:** Tailwind CSS 4 + shadcn/ui

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

### 3. Configure services

#### Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run the migrations in `supabase/migrations/` via the SQL editor
3. Enable Google/GitHub OAuth in Authentication > Providers
4. Copy your project URL and keys to `.env.local`

#### Stripe
1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Create a product with a recurring price in the Dashboard
3. Copy your API keys and price ID to `.env.local`
4. Set up webhook endpoint: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

#### Resend
1. Create an account at [resend.com](https://resend.com)
2. Verify your domain
3. Copy your API key to `.env.local`
4. Update `EMAIL_FROM` with your verified domain

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── (auth)/         # Login, signup, forgot password
├── (app)/          # Protected dashboard routes
├── (marketing)/    # Public pages (home, pricing)
└── api/            # API routes (webhooks)

components/
├── ui/             # Base components (shadcn/ui)
├── dashboard/      # Dashboard-specific components
└── shared/         # Navbar, Footer

lib/
├── supabase/       # Supabase client setup
├── stripe/         # Stripe client & helpers
└── resend/         # Email client

hooks/              # Custom React hooks
types/              # TypeScript interfaces
```

## Available Dependencies

These are installed and ready to use:

- **Zod** - Schema validation
- **Zustand** - State management
- **Drizzle ORM** - Type-safe ORM (alternative to Supabase client)

## Deploy

Deploy to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Remember to:
1. Add all environment variables
2. Set up Stripe webhook for your production URL
