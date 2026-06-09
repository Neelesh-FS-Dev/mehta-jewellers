-- ============================================================================
-- Mehta Jewellers — gold_rates uniqueness
-- Lets the auto-updater (and admin) upsert one rate per metal + purity per day.
-- ============================================================================

-- Collapse any pre-existing duplicates first (keep the most recent row).
delete from gold_rates a
using gold_rates b
where a.id < b.id
  and a.metal = b.metal
  and a.purity = b.purity
  and a.effective_date = b.effective_date;

alter table gold_rates
  drop constraint if exists gold_rates_metal_purity_date_key;

alter table gold_rates
  add constraint gold_rates_metal_purity_date_key
  unique (metal, purity, effective_date);
