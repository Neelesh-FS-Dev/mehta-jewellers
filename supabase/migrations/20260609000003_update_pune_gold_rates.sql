-- ============================================================================
-- Mehta Jewellers — Update gold rates to current Pune figures (09 Jun 2026)
-- Idempotent upsert on (metal, purity, effective_date).
-- ============================================================================
insert into gold_rates (metal, purity, rate_per_gram, currency, effective_date, is_active) values
  ('gold', '24K', 15316.00, 'INR', current_date, true),
  ('gold', '22K', 14040.00, 'INR', current_date, true),
  ('gold', '18K', 11487.00, 'INR', current_date, true)
on conflict (metal, purity, effective_date) do update set
  rate_per_gram = excluded.rate_per_gram,
  is_active = true;
