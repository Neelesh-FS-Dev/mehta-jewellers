import { motion } from 'framer-motion'
import { Coins, TrendingUp } from 'lucide-react'
import { useLatestGoldRates } from '@/hooks/useGoldRates'
import { formatCurrency, formatDate } from '@/utils/format'

export function RateBanner() {
  const { data: rates } = useLatestGoldRates()
  if (!rates || rates.length === 0) return null

  return (
    <section className="container-luxe py-12">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal-800 to-ink p-8 sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              <TrendingUp className="size-4" /> Live Rates
            </span>
            <h2 className="mt-3 font-serif text-fluid-3xl text-ivory">
              Today's Gold &amp; Silver Rates
            </h2>
            <p className="mt-2 text-sm text-ivory/50">
              Updated {formatDate(rates[0].effective_date)} · Indicative
              showroom rates
            </p>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-2xl">
            {rates.slice(0, 4).map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
              >
                <Coins className="mx-auto mb-2 size-5 text-gold" />
                <p className="text-xs uppercase tracking-wider text-ivory/50 capitalize">
                  {r.metal} {r.purity}
                </p>
                <p className="mt-1 font-serif text-xl text-gold-light">
                  {formatCurrency(r.rate_per_gram, r.currency)}
                </p>
                <p className="text-[0.65rem] text-ivory/40">per gram</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
