-- ============================================================================
-- Mehta Jewellers — Rich seed data
-- Runs automatically with `supabase db reset`, or paste into the SQL editor.
-- Idempotent: re-running refreshes content without creating duplicates.
-- Images use Unsplash URLs as placeholders — replace with your own photography
-- via the Admin dashboard (uploads go to Supabase Storage).
-- ============================================================================

-- ── Collections (curated themes, with cover images) ──────────────────────────
insert into collections (name, slug, description, image_url, is_featured, sort_order) values
  ('Bridal', 'bridal', 'Heirloom bridal sets crafted for your most precious day.', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80', true, 1),
  ('Diamond', 'diamond', 'Brilliant-cut diamonds set in 18K gold.', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80', true, 2),
  ('Gold', 'gold', 'Pure 22K gold jewellery in timeless designs.', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80', true, 3),
  ('Silver', 'silver', 'Contemporary sterling silver for everyday elegance.', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80', false, 4),
  ('Polki & Kundan', 'polki-kundan', 'Traditional uncut-diamond polki and kundan craftsmanship.', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80', true, 5),
  ('Daily Wear', 'daily-wear', 'Lightweight, elegant pieces for everyday sparkle.', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=800&q=80', false, 6),
  ('Men''s Jewellery', 'mens', 'Bold, refined pieces designed for the modern man.', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80', false, 7),
  ('Gemstone', 'gemstone', 'Vivid emeralds, rubies and sapphires set in fine gold.', 'https://images.unsplash.com/photo-1535556261767-3b9a4c1d3b2f?auto=format&fit=crop&w=800&q=80', true, 8)
on conflict (slug) do update set
  name        = excluded.name,
  description = excluded.description,
  image_url   = excluded.image_url,
  is_featured = excluded.is_featured,
  sort_order  = excluded.sort_order;

-- ── Categories (global jewellery types, shared across collections) ────────────
insert into categories (name, slug, description, image_url, is_featured, sort_order) values
  ('Rings', 'rings', 'Solitaires, bands and statement cocktail rings.', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80', true, 1),
  ('Necklaces', 'necklaces', 'Chokers, harams and statement necklaces.', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80', true, 2),
  ('Earrings', 'earrings', 'Studs, jhumkas and chandbalis for every occasion.', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80', true, 3),
  ('Bangles', 'bangles', 'Handcrafted bangles, kadas and bangle sets.', 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=600&q=80', true, 4),
  ('Bracelets', 'bracelets', 'Tennis, charm and chain bracelets.', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80', true, 5),
  ('Pendants', 'pendants', 'Delicate pendants and pendant sets.', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=600&q=80', true, 6),
  ('Chains', 'chains', 'Rope, box and slim everyday chains.', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', false, 7),
  ('Mangalsutra', 'mangalsutra', 'Traditional and contemporary mangalsutras.', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80', false, 8),
  ('Anklets', 'anklets', 'Payals and anklets with delicate detailing.', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80', false, 9),
  ('Maang Tikka', 'maang-tikka', 'Regal maang tikkas to complete the bridal look.', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=600&q=80', false, 10)
on conflict (slug) do update set
  name        = excluded.name,
  description = excluded.description,
  image_url   = excluded.image_url,
  is_featured = excluded.is_featured,
  sort_order  = excluded.sort_order;

-- ── Gold & silver rates ─────────────────────────────────────────────────────
-- Indicative Pune rates (per gram). Update to current figures via the Admin
-- dashboard or the update-gold-rates Edge Function.
insert into gold_rates (metal, purity, rate_per_gram, effective_date, is_active) values
  ('gold', '24K', 15316.00, current_date, true),
  ('gold', '22K', 14040.00, current_date, true),
  ('gold', '18K', 11487.00, current_date, true),
  ('silver', 'Silver', 260.00, current_date, true)
on conflict (metal, purity, effective_date) do update set
  rate_per_gram = excluded.rate_per_gram,
  is_active = true;

-- ── Testimonials ────────────────────────────────────────────────────────────
insert into testimonials (customer_name, location, rating, message, is_featured)
select v.name, v.loc, v.rating, v.msg, v.featured
from (values
  ('Ananya Sharma', 'Mumbai', 5, 'The bridal set exceeded every expectation. Craftsmanship is unmatched and the team made me feel like royalty.', true),
  ('Rohan Mehta', 'Pune', 5, 'Transparent pricing and stunning designs. Highly recommend the diamond collection — certified and beautiful.', true),
  ('Priya Nair', 'Delhi', 5, 'Booked an appointment and the personal attention was wonderful. Found the perfect anniversary gift.', true),
  ('Vikram Desai', 'Ahmedabad', 5, 'Three generations of my family have trusted Mehta Jewellers. The quality never disappoints.', true),
  ('Sneha Iyer', 'Bengaluru', 5, 'The polki earrings are exquisite. Loved that I could enquire on WhatsApp before visiting.', true),
  ('Arjun Kapoor', 'Jaipur', 4, 'Beautiful gold bangles with intricate work. Excellent service and honest hallmarking.', true),
  ('Meera Joshi', 'Nagpur', 5, 'My mangalsutra is elegant and so well finished. The staff helped me customise it perfectly.', true),
  ('Karan Malhotra', 'Pune', 5, 'Bought a men''s diamond ring — understated and classy. The certification gave me complete confidence.', true)
) as v(name, loc, rating, msg, featured)
where not exists (
  select 1 from testimonials t where t.customer_name = v.name and t.message = v.msg
);

-- ── Products ────────────────────────────────────────────────────────────────
insert into products (name, slug, collection_id, category_id, description, material, purity, weight_grams, gender, price_label, is_featured, sort_order)
select v.name, v.slug, c.id, cat.id, v.description, v.material, v.purity, v.weight, v.gender, 'Price on Request', v.featured, v.sort
from (values
  -- Bridal ------------------------------------------------------------------
  ('Royal Polki Necklace', 'royal-polki-necklace', 'bridal', 'necklaces', 'An exquisite uncut-diamond polki necklace in 22K gold, perfect for the modern bride.', 'Gold', '22K', 48.5, 'Women', true, 1),
  ('Kundan Bridal Set', 'kundan-bridal-set', 'bridal', 'necklaces', 'A complete kundan bridal set — necklace, earrings and maang tikka — in radiant 22K gold.', 'Gold', '22K', 65.0, 'Women', true, 2),
  ('Temple Jewellery Haram', 'temple-jewellery-haram', 'bridal', 'necklaces', 'A long temple-style haram featuring goddess motifs and antique gold finish.', 'Gold', '22K', 80.0, 'Women', false, 3),
  ('Bridal Jhumka Earrings', 'bridal-jhumka-earrings', 'bridal', 'earrings', 'Grand bridal jhumkas with pearl and polki detailing for a regal finish.', 'Gold', '22K', 26.0, 'Women', true, 4),
  ('Bridal Maang Tikka', 'bridal-maang-tikka', 'bridal', 'maang-tikka', 'A statement bridal maang tikka with uncut diamonds and a teardrop pendant.', 'Gold', '22K', 14.0, 'Women', false, 5),
  ('Bridal Kada Pair', 'bridal-kada-pair', 'bridal', 'bangles', 'A pair of broad bridal kadas with intricate meenakari and kundan work.', 'Gold', '22K', 58.0, 'Women', false, 6),
  -- Diamond -----------------------------------------------------------------
  ('Solitaire Diamond Ring', 'solitaire-diamond-ring', 'diamond', 'rings', 'A timeless solitaire set in 18K white gold with a certified brilliant-cut diamond.', 'Gold', '18K', 6.2, 'Women', true, 1),
  ('Diamond Tennis Bracelet', 'diamond-tennis-bracelet', 'diamond', 'bracelets', 'A continuous line of certified diamonds in 18K gold — understated brilliance.', 'Gold', '18K', 14.0, 'Women', true, 2),
  ('Diamond Stud Earrings', 'diamond-stud-earrings', 'diamond', 'earrings', 'Classic four-prong diamond studs that complement every occasion.', 'Gold', '18K', 4.0, 'Women', false, 3),
  ('Diamond Pendant Set', 'diamond-pendant-set', 'diamond', 'pendants', 'A halo diamond pendant with matching studs in 18K rose gold.', 'Gold', '18K', 7.5, 'Women', true, 4),
  ('Diamond Mangalsutra', 'diamond-mangalsutra', 'diamond', 'mangalsutra', 'A modern mangalsutra with a diamond pendant on a fine black-bead chain.', 'Gold', '18K', 9.0, 'Women', false, 5),
  ('Diamond Eternity Band', 'diamond-eternity-band', 'diamond', 'rings', 'A full eternity band of pavé-set diamonds in 18K gold.', 'Gold', '18K', 5.0, 'Women', false, 6),
  -- Gold --------------------------------------------------------------------
  ('Classic Gold Bangle Set', 'classic-gold-bangle-set', 'gold', 'bangles', 'A set of six handcrafted 22K gold bangles with intricate filigree work.', 'Gold', '22K', 72.0, 'Women', true, 1),
  ('Antique Gold Choker', 'antique-gold-choker', 'gold', 'necklaces', 'A statement antique-finish choker with delicate beadwork in 22K gold.', 'Gold', '22K', 55.0, 'Women', false, 2),
  ('Gold Jhumka Earrings', 'gold-jhumka-earrings', 'gold', 'earrings', 'Traditional dome-shaped jhumkas with pearl drops in pure 22K gold.', 'Gold', '22K', 18.0, 'Women', true, 3),
  ('Gold Rope Chain', 'gold-rope-chain', 'gold', 'chains', 'A substantial 22K gold rope chain with a secure lobster clasp.', 'Gold', '22K', 24.0, 'Unisex', false, 4),
  ('Gold Temple Necklace', 'gold-temple-necklace', 'gold', 'necklaces', 'An antique temple necklace with Lakshmi motifs and ruby accents.', 'Gold', '22K', 62.0, 'Women', false, 5),
  ('Gold Cocktail Ring', 'gold-cocktail-ring', 'gold', 'rings', 'A bold 22K gold cocktail ring with a hand-engraved floral crown.', 'Gold', '22K', 11.0, 'Women', false, 6),
  -- Silver ------------------------------------------------------------------
  ('Sterling Silver Anklet', 'sterling-silver-anklet', 'silver', 'anklets', 'Delicate sterling silver anklets with ghungroo detailing for everyday charm.', 'Silver', 'Silver', 28.0, 'Women', false, 1),
  ('Oxidised Silver Necklace', 'oxidised-silver-necklace', 'silver', 'necklaces', 'A bohemian oxidised silver necklace with tribal-inspired motifs.', 'Silver', 'Silver', 40.0, 'Women', false, 2),
  ('Silver Charm Bracelet', 'silver-charm-bracelet', 'silver', 'bracelets', 'A playful sterling silver charm bracelet you can build over time.', 'Silver', 'Silver', 18.0, 'Women', false, 3),
  ('Silver Stud Earrings', 'silver-stud-earrings', 'silver', 'earrings', 'Minimalist sterling silver studs with cubic-zirconia sparkle.', 'Silver', 'Silver', 6.0, 'Women', false, 4),
  -- Polki & Kundan ----------------------------------------------------------
  ('Uncut Diamond Polki Earrings', 'uncut-diamond-polki-earrings', 'polki-kundan', 'earrings', 'Heritage polki earrings with uncut diamonds and emerald drops.', 'Gold', '22K', 22.0, 'Women', true, 1),
  ('Kundan Maang Tikka', 'kundan-maang-tikka', 'polki-kundan', 'maang-tikka', 'A regal kundan maang tikka to complete the bridal look.', 'Gold', '22K', 12.0, 'Women', false, 2),
  ('Polki Necklace Set', 'polki-necklace-set', 'polki-kundan', 'necklaces', 'A grand polki necklace set with matching earrings and pearl strings.', 'Gold', '22K', 70.0, 'Women', true, 3),
  ('Kundan Bangle Pair', 'kundan-bangle-pair', 'polki-kundan', 'bangles', 'A pair of kundan bangles with vibrant meenakari on the reverse.', 'Gold', '22K', 46.0, 'Women', false, 4),
  -- Daily Wear --------------------------------------------------------------
  ('Minimalist Gold Pendant', 'minimalist-gold-pendant', 'daily-wear', 'pendants', 'A sleek 18K gold pendant on a fine chain — effortless everyday elegance.', 'Gold', '18K', 4.5, 'Women', true, 1),
  ('Rose Gold Bracelet', 'rose-gold-bracelet', 'daily-wear', 'bracelets', 'A dainty rose-gold bracelet with a subtle diamond accent.', 'Gold', '18K', 8.0, 'Women', false, 2),
  ('Everyday Gold Studs', 'everyday-gold-studs', 'daily-wear', 'earrings', 'Petite 18K gold studs that go from desk to dinner with ease.', 'Gold', '18K', 3.0, 'Women', false, 3),
  ('Slim Gold Chain', 'slim-gold-chain', 'daily-wear', 'chains', 'A featherlight 18K gold chain perfect for layering.', 'Gold', '18K', 5.0, 'Unisex', false, 4),
  -- Men''s -------------------------------------------------------------------
  ('Men''s Gold Kada', 'mens-gold-kada', 'mens', 'bangles', 'A bold, hand-finished 22K gold kada with a brushed-matte texture.', 'Gold', '22K', 35.0, 'Men', false, 1),
  ('Men''s Diamond Ring', 'mens-diamond-ring', 'mens', 'rings', 'A masculine 18K gold ring with a bezel-set black diamond.', 'Gold', '18K', 9.0, 'Men', true, 2),
  ('Men''s Gold Chain', 'mens-gold-chain', 'mens', 'chains', 'A heavy 22K gold curb chain with a bold, secure clasp.', 'Gold', '22K', 42.0, 'Men', false, 3),
  -- Gemstone ----------------------------------------------------------------
  ('Emerald Drop Earrings', 'emerald-drop-earrings', 'gemstone', 'earrings', 'Vivid Colombian emeralds suspended from diamond-set tops in 18K gold.', 'Gold', '18K', 10.0, 'Women', true, 1),
  ('Ruby Pendant', 'ruby-pendant', 'gemstone', 'pendants', 'A pigeon-blood ruby framed by a diamond halo in 18K gold.', 'Gold', '18K', 6.0, 'Women', false, 2),
  ('Sapphire Cocktail Ring', 'sapphire-cocktail-ring', 'gemstone', 'rings', 'A striking blue sapphire cocktail ring with a diamond shoulder.', 'Gold', '18K', 8.5, 'Women', true, 3)
) as v(name, slug, col_slug, cat_slug, description, material, purity, weight, gender, featured, sort)
join collections c on c.slug = v.col_slug
join categories cat on cat.slug = v.cat_slug
on conflict (slug) do update set
  collection_id = excluded.collection_id,
  category_id   = excluded.category_id,
  description   = excluded.description,
  material      = excluded.material,
  purity        = excluded.purity,
  weight_grams  = excluded.weight_grams,
  gender        = excluded.gender,
  is_featured   = excluded.is_featured,
  sort_order    = excluded.sort_order;

-- ── Product images (primary for every product; a few have a second angle) ────
insert into product_images (product_id, image_url, alt, is_primary, sort_order)
select p.id, v.url, p.name, v.is_primary, v.sort
from (values
  ('royal-polki-necklace', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80', true, 0),
  ('royal-polki-necklace', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', false, 1),
  ('kundan-bridal-set', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('temple-jewellery-haram', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=900&q=80', true, 0),
  ('bridal-jhumka-earrings', 'https://images.unsplash.com/photo-1561172317-9b1c4c1d3a6e?auto=format&fit=crop&w=900&q=80', true, 0),
  ('bridal-maang-tikka', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=900&q=80', true, 0),
  ('bridal-kada-pair', 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=900&q=80', true, 0),
  ('solitaire-diamond-ring', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80', true, 0),
  ('solitaire-diamond-ring', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', false, 1),
  ('diamond-tennis-bracelet', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('diamond-stud-earrings', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', true, 0),
  ('diamond-pendant-set', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80', true, 0),
  ('diamond-mangalsutra', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', true, 0),
  ('diamond-eternity-band', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80', true, 0),
  ('classic-gold-bangle-set', 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=900&q=80', true, 0),
  ('antique-gold-choker', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', true, 0),
  ('gold-jhumka-earrings', 'https://images.unsplash.com/photo-1561172317-9b1c4c1d3a6e?auto=format&fit=crop&w=900&q=80', true, 0),
  ('gold-rope-chain', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', true, 0),
  ('gold-temple-necklace', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=900&q=80', true, 0),
  ('gold-cocktail-ring', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', true, 0),
  ('sterling-silver-anklet', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', true, 0),
  ('oxidised-silver-necklace', 'https://images.unsplash.com/photo-1535556261767-3b9a4c1d3b2f?auto=format&fit=crop&w=900&q=80', true, 0),
  ('silver-charm-bracelet', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('silver-stud-earrings', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', true, 0),
  ('uncut-diamond-polki-earrings', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('kundan-maang-tikka', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=900&q=80', true, 0),
  ('polki-necklace-set', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('kundan-bangle-pair', 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=900&q=80', true, 0),
  ('minimalist-gold-pendant', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80', true, 0),
  ('rose-gold-bracelet', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80', true, 0),
  ('everyday-gold-studs', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', true, 0),
  ('slim-gold-chain', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', true, 0),
  ('mens-gold-kada', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=80', true, 0),
  ('mens-diamond-ring', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80', true, 0),
  ('mens-gold-chain', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=80', true, 0),
  ('emerald-drop-earrings', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80', true, 0),
  ('ruby-pendant', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80', true, 0),
  ('sapphire-cocktail-ring', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80', true, 0)
) as v(slug, url, is_primary, sort)
join products p on p.slug = v.slug
where not exists (
  select 1 from product_images pi where pi.product_id = p.id and pi.image_url = v.url
);

-- ── Gallery (About page) ────────────────────────────────────────────────────
insert into gallery (title, image_url, category, is_active, sort_order)
select v.title, v.url, v.category, true, v.sort
from (values
  ('Bridal Splendour', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80', 'Bridal', 1),
  ('Diamond Brilliance', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80', 'Diamond', 2),
  ('Pure Gold', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80', 'Gold', 3),
  ('Handcrafted Detail', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=700&q=80', 'Craft', 4),
  ('Elegant Earrings', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80', 'Earrings', 5),
  ('Timeless Rings', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80', 'Rings', 6),
  ('Golden Bangles', 'https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=700&q=80', 'Gold', 7),
  ('Statement Necklace', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80', 'Necklace', 8),
  ('Temple Heritage', 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=700&q=80', 'Craft', 9),
  ('Polki Artistry', 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=700&q=80', 'Polki', 10),
  ('Everyday Sparkle', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=700&q=80', 'Daily', 11),
  ('Jhumka Detail', 'https://images.unsplash.com/photo-1561172317-9b1c4c1d3a6e?auto=format&fit=crop&w=700&q=80', 'Earrings', 12)
) as v(title, url, category, sort)
where not exists (
  select 1 from gallery g where g.image_url = v.url
);
