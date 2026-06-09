// ============================================================================
// Mehta Jewellers — update-gold-rates Edge Function
//
// Fetches live gold/silver spot prices (USD/oz), converts to per-gram in your
// currency, applies a configurable markup per purity, and upserts the rows the
// website already reads from the `gold_rates` table.
//
// Spot is the *international* price — your markup approximates local dealer
// premium / making so the displayed rate stays under your control.
//
// Secrets (set with `supabase secrets set ...`):
//   RATE_CURRENCY        target currency (default "INR")
//   RATE_MARKUP_PERCENT  premium added on top of spot (default "8")
//   USD_INR_FALLBACK     FX fallback if the rate API is down (default "83")
//   CRON_SECRET          optional shared secret required in `x-cron-secret`
//
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically.
// ============================================================================
import { createClient } from 'npm:@supabase/supabase-js@2'

const TROY_OUNCE_GRAMS = 31.1034768

// Gold purity factors (fineness). Silver is handled separately.
const GOLD_PURITIES = [
  { purity: '24K', factor: 0.999 },
  { purity: '22K', factor: 0.916 },
  { purity: '18K', factor: 0.75 },
] as const

async function fetchSpotUsdPerOz(symbol: 'XAU' | 'XAG'): Promise<number> {
  // gold-api.com — free, no key. Returns { price: <usd per troy ounce> }.
  const res = await fetch(`https://api.gold-api.com/price/${symbol}`)
  if (!res.ok) throw new Error(`gold-api ${symbol} failed: ${res.status}`)
  const json = await res.json()
  const price = Number(json?.price)
  if (!price || Number.isNaN(price)) {
    throw new Error(`gold-api ${symbol} returned no price`)
  }
  return price
}

async function fetchUsdRate(currency: string, fallback: number): Promise<number> {
  if (currency === 'USD') return 1
  try {
    // open.er-api.com — free, no key.
    const res = await fetch('https://open.er-api.com/v6/latest/USD')
    const json = await res.json()
    const rate = Number(json?.rates?.[currency])
    if (rate && !Number.isNaN(rate)) return rate
  } catch {
    // fall through to the configured fallback
  }
  return fallback
}

Deno.serve(async (req) => {
  // Optional shared-secret guard (recommended for the public endpoint).
  const cronSecret = Deno.env.get('CRON_SECRET')
  if (cronSecret && req.headers.get('x-cron-secret') !== cronSecret) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const currency = Deno.env.get('RATE_CURRENCY') ?? 'INR'
    const markup = Number(Deno.env.get('RATE_MARKUP_PERCENT') ?? '8') / 100
    const fxFallback = Number(Deno.env.get('USD_INR_FALLBACK') ?? '83')

    const [goldOz, silverOz, fx] = await Promise.all([
      fetchSpotUsdPerOz('XAU'),
      fetchSpotUsdPerOz('XAG'),
      fetchUsdRate(currency, fxFallback),
    ])

    const goldPerGramPure = (goldOz / TROY_OUNCE_GRAMS) * fx
    const silverPerGram = (silverOz / TROY_OUNCE_GRAMS) * fx
    const round2 = (v: number) => Math.round(v * 100) / 100
    const withMarkup = (v: number) => round2(v * (1 + markup))

    const today = new Date().toISOString().slice(0, 10)
    const rows = [
      ...GOLD_PURITIES.map((p) => ({
        metal: 'gold',
        purity: p.purity,
        rate_per_gram: withMarkup(goldPerGramPure * p.factor),
        currency,
        effective_date: today,
        is_active: true,
      })),
      {
        metal: 'silver',
        purity: 'Silver',
        rate_per_gram: withMarkup(silverPerGram),
        currency,
        effective_date: today,
        is_active: true,
      },
    ]

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )
    const { error } = await supabase
      .from('gold_rates')
      .upsert(rows, { onConflict: 'metal,purity,effective_date' })
    if (error) throw error

    return new Response(
      JSON.stringify({
        ok: true,
        date: today,
        currency,
        markupPercent: markup * 100,
        usdToCurrency: fx,
        updated: rows.length,
        rows,
      }),
      { headers: { 'Content-Type': 'application/json' } },
    )
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
})
