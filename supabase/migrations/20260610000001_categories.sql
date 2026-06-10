-- ============================================================================
-- Mehta Jewellers — Categories
-- Adds a global "jewellery type" taxonomy (Rings, Necklaces, Earrings…) that is
-- shared across collections. Products gain an optional category_id so a piece is
-- both in a curated collection (e.g. Bridal) AND a type (e.g. Necklaces).
-- Apply with:  supabase db push
-- ============================================================================

-- Table ----------------------------------------------------------------------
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

-- Link products → category ---------------------------------------------------
alter table products
  add column if not exists category_id uuid references categories(id) on delete set null;
create index if not exists products_category_idx on products(category_id);

-- updated_at trigger ---------------------------------------------------------
drop trigger if exists set_categories_updated_at on categories;
create trigger set_categories_updated_at before update on categories
  for each row execute function set_updated_at();

-- Row Level Security ---------------------------------------------------------
alter table categories enable row level security;

drop policy if exists "public read active categories" on categories;
create policy "public read active categories" on categories
  for select using (is_active = true);

drop policy if exists "admin all categories" on categories;
create policy "admin all categories" on categories
  for all to authenticated using (true) with check (true);

-- Storage bucket for category cover images -----------------------------------
insert into storage.buckets (id, name, public)
values ('categories', 'categories', true)
on conflict (id) do nothing;

-- Re-create the shared media storage policies to include the new bucket.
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
