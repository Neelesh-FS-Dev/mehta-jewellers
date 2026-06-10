-- ============================================================================
-- Mehta Jewellers — Supabase schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).
-- It is idempotent-ish: safe to run on a fresh project.
-- ============================================================================

-- Extensions ----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- Enums ----------------------------------------------------------------------
do $$ begin
  create type metal_type as enum ('gold', 'silver');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_status as enum ('new', 'contacted', 'closed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_source as enum ('whatsapp', 'contact', 'product');
exception when duplicate_object then null; end $$;

do $$ begin
  create type appointment_status as enum ('pending', 'confirmed', 'cancelled', 'completed');
exception when duplicate_object then null; end $$;

-- updated_at trigger helper --------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ============================================================================
-- Tables
-- ============================================================================

-- Collections ----------------------------------------------------------------
create table if not exists collections (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text,
  image_url   text,
  is_featured boolean not null default false,
  is_active   boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Categories (global jewellery types, shared across collections) --------------
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text,
  image_url   text,
  is_featured boolean not null default false,
  is_active   boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Products -------------------------------------------------------------------
create table if not exists products (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  slug             text not null unique,
  collection_id    uuid references collections(id) on delete set null,
  category_id      uuid references categories(id) on delete set null,
  description      text,
  material         text,
  purity           text,
  weight_grams     numeric(10,2),
  gender           text,
  price_label      text default 'Price on Request',
  is_featured      boolean not null default false,
  is_active        boolean not null default true,
  sort_order       integer not null default 0,
  meta_title       text,
  meta_description text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists products_collection_idx on products(collection_id);
create index if not exists products_category_idx on products(category_id);
create index if not exists products_active_idx on products(is_active);

-- Product images -------------------------------------------------------------
create table if not exists product_images (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url  text not null,
  alt        text,
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists product_images_product_idx on product_images(product_id);

-- Gallery --------------------------------------------------------------------
create table if not exists gallery (
  id         uuid primary key default gen_random_uuid(),
  title      text,
  image_url  text not null,
  category   text,
  is_active  boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Testimonials ---------------------------------------------------------------
create table if not exists testimonials (
  id            uuid primary key default gen_random_uuid(),
  customer_name text not null,
  location      text,
  rating        integer not null default 5 check (rating between 1 and 5),
  message       text not null,
  avatar_url    text,
  is_featured   boolean not null default false,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Gold rates -----------------------------------------------------------------
create table if not exists gold_rates (
  id             uuid primary key default gen_random_uuid(),
  metal          metal_type not null,
  purity         text not null,
  rate_per_gram  numeric(12,2) not null,
  currency       text not null default 'INR',
  effective_date date not null default current_date,
  is_active      boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  -- One rate per metal + purity per day (enables daily upserts).
  unique (metal, purity, effective_date)
);
create index if not exists gold_rates_active_idx on gold_rates(is_active, effective_date desc);

-- Inquiries ------------------------------------------------------------------
create table if not exists inquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  phone      text not null,
  email      text,
  product_id uuid references products(id) on delete set null,
  subject    text,
  message    text,
  source     inquiry_source not null default 'contact',
  status     inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);
create index if not exists inquiries_status_idx on inquiries(status, created_at desc);

-- Appointments ---------------------------------------------------------------
create table if not exists appointments (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  phone          text not null,
  email          text,
  preferred_date date not null,
  preferred_time text not null,
  message        text,
  status         appointment_status not null default 'pending',
  created_at     timestamptz not null default now()
);
create index if not exists appointments_status_idx on appointments(status, preferred_date);

-- updated_at triggers --------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['collections','categories','products','gallery','testimonials','gold_rates']
  loop
    execute format(
      'drop trigger if exists set_%1$s_updated_at on %1$s;
       create trigger set_%1$s_updated_at before update on %1$s
       for each row execute function set_updated_at();', t);
  end loop;
end $$;

-- ============================================================================
-- Row Level Security
--   • Public (anon): read active content; insert inquiries + appointments.
--   • Admin (authenticated): full CRUD on everything.
-- ============================================================================
alter table collections    enable row level security;
alter table categories     enable row level security;
alter table products       enable row level security;
alter table product_images enable row level security;
alter table gallery        enable row level security;
alter table testimonials   enable row level security;
alter table gold_rates     enable row level security;
alter table inquiries      enable row level security;
alter table appointments   enable row level security;

-- Public read policies (only active rows) ------------------------------------
drop policy if exists "public read active collections" on collections;
create policy "public read active collections" on collections
  for select using (is_active = true);

drop policy if exists "public read active categories" on categories;
create policy "public read active categories" on categories
  for select using (is_active = true);

drop policy if exists "public read active products" on products;
create policy "public read active products" on products
  for select using (is_active = true);

drop policy if exists "public read product images" on product_images;
create policy "public read product images" on product_images
  for select using (
    exists (select 1 from products p where p.id = product_id and p.is_active)
  );

drop policy if exists "public read active gallery" on gallery;
create policy "public read active gallery" on gallery
  for select using (is_active = true);

drop policy if exists "public read active testimonials" on testimonials;
create policy "public read active testimonials" on testimonials
  for select using (is_active = true);

drop policy if exists "public read active gold rates" on gold_rates;
create policy "public read active gold rates" on gold_rates
  for select using (is_active = true);

-- Public insert: leads --------------------------------------------------------
drop policy if exists "public insert inquiries" on inquiries;
create policy "public insert inquiries" on inquiries
  for insert with check (true);

drop policy if exists "public insert appointments" on appointments;
create policy "public insert appointments" on appointments
  for insert with check (true);

-- Authenticated (admin) full access on every table --------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'collections','categories','products','product_images','gallery',
    'testimonials','gold_rates','inquiries','appointments'
  ]
  loop
    execute format('drop policy if exists "admin all %1$s" on %1$s;', t);
    execute format(
      'create policy "admin all %1$s" on %1$s
         for all to authenticated using (true) with check (true);', t);
  end loop;
end $$;

-- ============================================================================
-- Storage buckets (public read, authenticated write)
-- ============================================================================
insert into storage.buckets (id, name, public)
values
  ('products', 'products', true),
  ('collections', 'collections', true),
  ('categories', 'categories', true),
  ('gallery', 'gallery', true),
  ('testimonials', 'testimonials', true)
on conflict (id) do nothing;

drop policy if exists "public read media" on storage.objects;
create policy "public read media" on storage.objects
  for select using (
    bucket_id in ('products','collections','categories','gallery','testimonials')
  );

drop policy if exists "admin upload media" on storage.objects;
create policy "admin upload media" on storage.objects
  for insert to authenticated with check (
    bucket_id in ('products','collections','categories','gallery','testimonials')
  );

drop policy if exists "admin update media" on storage.objects;
create policy "admin update media" on storage.objects
  for update to authenticated using (
    bucket_id in ('products','collections','categories','gallery','testimonials')
  );

drop policy if exists "admin delete media" on storage.objects;
create policy "admin delete media" on storage.objects
  for delete to authenticated using (
    bucket_id in ('products','collections','categories','gallery','testimonials')
  );

-- ============================================================================
-- Realtime (admin inboxes)
-- ============================================================================
do $$ begin
  alter publication supabase_realtime add table inquiries;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table appointments;
exception when duplicate_object then null; end $$;

-- ============================================================================
-- Seed data
-- ============================================================================
-- Seed content has moved to supabase/seed.sql. After running this schema,
-- run that file (or `supabase db reset`, which applies migrations + seed).
-- ============================================================================
