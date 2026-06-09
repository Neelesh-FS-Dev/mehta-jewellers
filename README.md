# Mehta Jewellers

A production-ready **jewellery showroom website** (not e-commerce) built with React, Vite, TypeScript, Tailwind CSS, Supabase, TanStack Query and Framer Motion.

It showcases collections, generates WhatsApp & contact inquiries, books showroom
appointments, displays live gold/silver rates, and gives the owner a full admin
dashboard to manage all content.

> There is **no** cart, checkout, payments, orders or customer accounts by design.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + Vite 8 + TypeScript |
| Styling | Tailwind CSS v4 (luxury theme) |
| Routing | React Router v7 (lazy-loaded routes) |
| Animation | Framer Motion |
| Data / Auth / Storage / Realtime | Supabase |
| Server state | TanStack Query v5 |
| Forms & validation | React Hook Form + Zod |
| SEO | react-helmet-async |

---

## Getting Started

```bash
# 1. Install dependencies
yarn        # or npm install

# 2. Configure environment
cp .env.example .env
#   then fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see below)

# 3. Set up the database (see "Supabase Setup")

# 4. Run
yarn dev
```

The app runs in **demo mode** on placeholder credentials — pages render but data
is empty and a banner explains how to connect Supabase.

### Brand palette

| Token | Hex | Use |
| --- | --- | --- |
| Gold | `#D4AF37` | accents, CTAs, highlights |
| Black | `#111111` | headers, footer, dark sections |
| Cream | `#F8F5EE` | warm section backgrounds |
| White | `#FFFFFF` | cards / surfaces |

---

## Supabase Setup

You need a Supabase project (free tier is fine): <https://supabase.com>.

### Environment variables

From **Project Settings → API**, copy the values into `.env`:

```bash
VITE_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### Database

**Option A — Supabase SQL editor (quickest)**

1. Open **SQL Editor** in your project.
2. Paste and run [`supabase/schema.sql`](supabase/schema.sql) — creates tables,
   enums, triggers, RLS policies, storage buckets and realtime.
3. Paste and run [`supabase/seed.sql`](supabase/seed.sql) — sample collections,
   products, rates and testimonials.

**Option B — Supabase CLI (versioned migrations)**

```bash
supabase link --project-ref YOUR-PROJECT-REF
supabase db push          # applies supabase/migrations/*
supabase db reset         # (local) applies migrations + seed.sql
```

### Storage

The schema auto-creates four public-read / authenticated-write buckets:
`products`, `collections`, `gallery`, `testimonials`. No manual setup needed —
the admin uploaders write straight to them.

### Create the admin user

1. **Authentication → Providers → Email**: turn **off** public sign-ups.
2. **Authentication → Users → Add user**: create an email + password.
3. That user logs in at **`/admin/login`**.

### Realtime

The migration adds `inquiries` and `appointments` to the `supabase_realtime`
publication, so the admin inboxes update live with no extra config.

### Automated gold/silver rates (optional)

By default the admin sets rates manually. To auto-refresh them daily from live
spot prices, deploy the included Edge Function:

```bash
supabase db push                               # adds the gold_rates unique constraint
supabase secrets set RATE_MARKUP_PERCENT=8     # your premium over spot
supabase secrets set CRON_SECRET="$(openssl rand -hex 16)"
supabase functions deploy update-gold-rates
```

It pulls spot from free, key-less APIs (gold-api.com + open.er-api.com),
converts to per-gram in INR, applies your markup, and upserts `gold_rates` —
which the ticker and homepage banner already read. Schedule it with
[`supabase/functions/update-gold-rates/schedule.sql`](supabase/functions/update-gold-rates/schedule.sql)
or the dashboard Cron UI. Full details in the
[function README](supabase/functions/update-gold-rates/README.md).

---

## Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Start the dev server |
| `yarn build` | Type-check (`tsc -b`) and build for production |
| `yarn preview` | Preview the production build |
| `yarn lint` | Run ESLint |

---

## Project Structure

```
src/
├── api/            # Thin Supabase query functions per table
├── components/
│   ├── ui/         # Button, Input, Card, Modal, Toast, Switch, Spinner…
│   ├── layout/     # Navbar, Footer, Public/Admin layouts, ScrollToTop
│   ├── common/     # SEO, PageHero, SectionHeading, WhatsAppFloat, GoldRateTicker…
│   ├── home/       # Hero, FeaturedCollections, RateBanner, TestimonialSlider, CTA…
│   ├── product/    # ProductCard, ProductGrid, ProductGallery, InquiryButtons, form
│   └── admin/      # StatCard, DataState, ConfirmDialog, ImageUploader, PageHeader…
├── config/site.ts  # Phone, WhatsApp number, address, hours, socials, slots
├── hooks/          # TanStack Query hooks + useAuth (context)
├── lib/            # supabase client, queryClient, whatsapp link builder
├── pages/
│   ├── public/     # Home, Collections, CollectionDetail, ProductDetail, About, Contact, Appointment, 404
│   └── admin/      # Login, Dashboard + CRUD pages + Inquiries/Appointments inboxes
├── routes/         # ProtectedRoute
├── types/          # database.ts (Supabase types) + models.ts (app models)
└── utils/          # cn, format, validation (zod schemas)
supabase/schema.sql # Full database schema + RLS + storage + seed
```

---

## Routes

**Public:** `/` · `/collections` · `/collections/:slug` · `/product/:slug` ·
`/about` · `/contact` · `/appointment`

**Admin (protected):** `/admin/login` · `/admin` · `/admin/products` ·
`/admin/collections` · `/admin/gallery` · `/admin/testimonials` ·
`/admin/gold-rates` · `/admin/inquiries` · `/admin/appointments`

---

## Configuration

Update **`src/config/site.ts`** with the showroom's real details — WhatsApp number
(international format, no `+`), phone, email, address, Google Maps embed URL,
opening hours, social links and appointment time slots.

---

## Deploy to Vercel

The repo includes [`vercel.json`](vercel.json) with SPA rewrites (so deep links
like `/admin/products` work on refresh) and long-lived caching for hashed assets.

**Dashboard (recommended)**

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New → Project** and import the repo. Framework preset is
   detected as **Vite** automatically.
3. Under **Settings → Environment Variables**, add (for all environments):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. **Deploy.** Build command `yarn build`, output `dist` (already in `vercel.json`).

**CLI**

```bash
npm i -g vercel
vercel            # preview deploy
vercel --prod     # production deploy
# add env vars:
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

After deploying, add your Vercel domain to **Supabase → Authentication → URL
Configuration** (Site URL + redirect URLs) so admin auth works in production.

> Only the `anon` public key is exposed to the browser — that is expected and
> safe because Row Level Security restricts what it can do. **Never** put the
> `service_role` key in any `VITE_` variable.

---

## Security Notes

- Public visitors can only **read active content** and **insert** inquiries /
  appointments (enforced by Row Level Security in `schema.sql`).
- All create/update/delete operations require an authenticated admin session.
- Storage buckets are public-read, authenticated-write.
- Admin routes are guarded client-side by `ProtectedRoute` **and** server-side by RLS.
