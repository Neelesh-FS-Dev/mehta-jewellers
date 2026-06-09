-- ============================================================================
-- Mehta Jewellers — Seed data
-- Runs automatically with `supabase db reset`, or paste into the SQL editor.
-- Safe to run multiple times (idempotent via unique slugs / guards).
-- ============================================================================

-- Collections ----------------------------------------------------------------
insert into collections (name, slug, description, is_featured, sort_order) values
  ('Bridal', 'bridal', 'Heirloom bridal sets crafted for your most precious day.', true, 1),
  ('Diamond', 'diamond', 'Brilliant-cut diamonds set in 18K gold.', true, 2),
  ('Gold', 'gold', 'Pure 22K gold jewellery in timeless designs.', true, 3),
  ('Silver', 'silver', 'Contemporary sterling silver for everyday elegance.', false, 4)
on conflict (slug) do nothing;

-- Gold & silver rates --------------------------------------------------------
insert into gold_rates (metal, purity, rate_per_gram, effective_date, is_active) values
  ('gold', '24K', 7350.00, current_date, true),
  ('gold', '22K', 6740.00, current_date, true),
  ('gold', '18K', 5520.00, current_date, true),
  ('silver', 'Silver', 92.50, current_date, true)
on conflict do nothing;

-- Testimonials ---------------------------------------------------------------
insert into testimonials (customer_name, location, rating, message, is_featured) values
  ('Ananya Sharma', 'Mumbai', 5, 'The bridal set exceeded every expectation. Craftsmanship is unmatched.', true),
  ('Rohan Mehta', 'Pune', 5, 'Transparent pricing and stunning designs. Highly recommend the diamond collection.', true),
  ('Priya Nair', 'Delhi', 5, 'Booked an appointment and the personal attention was wonderful.', true)
on conflict do nothing;

-- Sample products (linked to seeded collections) -----------------------------
insert into products (name, slug, collection_id, description, material, purity, weight_grams, gender, price_label, is_featured, sort_order)
select 'Royal Polki Necklace', 'royal-polki-necklace', c.id,
       'An exquisite uncut-diamond polki necklace in 22K gold, perfect for the modern bride.',
       'Gold', '22K', 48.5, 'Women', 'Price on Request', true, 1
from collections c where c.slug = 'bridal'
on conflict (slug) do nothing;

insert into products (name, slug, collection_id, description, material, purity, weight_grams, gender, price_label, is_featured, sort_order)
select 'Solitaire Diamond Ring', 'solitaire-diamond-ring', c.id,
       'A timeless solitaire set in 18K white gold with a certified brilliant-cut diamond.',
       'Gold', '18K', 6.2, 'Women', 'Price on Request', true, 2
from collections c where c.slug = 'diamond'
on conflict (slug) do nothing;

insert into products (name, slug, collection_id, description, material, purity, weight_grams, gender, price_label, is_featured, sort_order)
select 'Classic Gold Bangle Set', 'classic-gold-bangle-set', c.id,
       'A set of six handcrafted 22K gold bangles with intricate filigree work.',
       'Gold', '22K', 72.0, 'Women', 'Price on Request', true, 3
from collections c where c.slug = 'gold'
on conflict (slug) do nothing;

insert into products (name, slug, collection_id, description, material, purity, weight_grams, gender, price_label, is_featured, sort_order)
select 'Sterling Silver Anklet', 'sterling-silver-anklet', c.id,
       'Delicate sterling silver anklets with ghungroo detailing for everyday charm.',
       'Silver', 'Silver', 28.0, 'Women', 'Price on Request', false, 4
from collections c where c.slug = 'silver'
on conflict (slug) do nothing;

-- NOTE: Product images upload to Supabase Storage via the Admin dashboard.
-- Add them at /admin/products after running this seed.
