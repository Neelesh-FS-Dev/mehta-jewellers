-- ============================================================================
-- Mehta Jewellers — Update silver rate to current Pune figure (09 Jun 2026)
-- ₹260 / gram. Idempotent upsert on (metal, purity, effective_date).
-- ============================================================================
insert into gold_rates (metal, purity, rate_per_gram, currency, effective_date, is_active) values
  ('silver', 'Silver', 260.00, 'INR', current_date, true)
on conflict (metal, purity, effective_date) do update set
  rate_per_gram = excluded.rate_per_gram,
  is_active = true;
