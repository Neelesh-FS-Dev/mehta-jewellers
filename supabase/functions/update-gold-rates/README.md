# update-gold-rates

Edge Function that refreshes the `gold_rates` table from live spot prices.

## What it does

1. Fetches **gold (XAU)** and **silver (XAG)** spot in USD/oz from
   [gold-api.com](https://gold-api.com) (free, no key).
2. Converts USD → your currency via [open.er-api.com](https://open.er-api.com)
   (free, no key), with a configurable fallback rate.
3. Converts per-troy-ounce → per-gram (`÷31.1034768`).
4. Applies your **markup %** and per-purity fineness (24K/22K/18K + silver).
5. **Upserts** one row per metal+purity for today into `gold_rates` — which the
   site ticker and homepage banner already read.

> Spot ≠ Indian retail rate. The markup approximates dealer premium / making so
> the displayed number stays under your control. Tune `RATE_MARKUP_PERCENT`.

## Deploy

```bash
# 1. Apply the unique constraint migration (needed for upsert)
supabase db push        # or run migrations/20260609000002_gold_rates_unique.sql

# 2. Set secrets
supabase secrets set RATE_CURRENCY=INR
supabase secrets set RATE_MARKUP_PERCENT=8
supabase secrets set USD_INR_FALLBACK=83
supabase secrets set CRON_SECRET="$(openssl rand -hex 16)"   # keep this value

# 3. Deploy the function
supabase functions deploy update-gold-rates

# 4. Test it once
curl -X POST \
  -H "x-cron-secret: <CRON_SECRET>" \
  https://<PROJECT_REF>.supabase.co/functions/v1/update-gold-rates
```

A successful response looks like:

```json
{ "ok": true, "date": "2026-06-09", "currency": "INR", "markupPercent": 8,
  "usdToCurrency": 83.1, "updated": 4, "rows": [ ... ] }
```

## Schedule (daily)

Run [`schedule.sql`](schedule.sql) in the SQL editor (fill in the placeholders),
**or** use the dashboard: *Integrations → Cron* → daily schedule pointing at the
function. The site picks up new rates automatically (TanStack Query refetch).

## Environment

| Secret | Default | Purpose |
| --- | --- | --- |
| `RATE_CURRENCY` | `INR` | Target display currency |
| `RATE_MARKUP_PERCENT` | `8` | Premium added on top of spot |
| `USD_INR_FALLBACK` | `83` | FX rate used if the FX API is down |
| `CRON_SECRET` | — | Required in the `x-cron-secret` header |

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected by Supabase
automatically — do not set them yourself.
