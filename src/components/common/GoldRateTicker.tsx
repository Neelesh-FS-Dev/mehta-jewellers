import { TrendingUp } from 'lucide-react'
import { useLatestGoldRates } from '@/hooks/useGoldRates'
import { formatCurrency } from '@/utils/format'

/** Slim marquee bar showing the latest gold/silver rates. */
export function GoldRateTicker() {
  const { data: rates } = useLatestGoldRates()

  if (!rates || rates.length === 0) return null

  const items = rates.map((r) => (
    <span key={r.id} className="inline-flex items-center gap-1.5 px-5">
      <span className="font-medium capitalize text-gold-light">
        {r.metal} {r.purity}
      </span>
      <span className="text-ivory/90">
        {formatCurrency(r.rate_per_gram, r.currency)}/g
      </span>
    </span>
  ))

  return (
    <div className="overflow-hidden border-b border-white/10 bg-ink text-xs text-ivory/80">
      <div className="container-luxe flex items-center gap-3 py-2">
        <span className="hidden shrink-0 items-center gap-1.5 font-semibold uppercase tracking-wider text-gold sm:inline-flex">
          <TrendingUp className="size-3.5" />
          Today's Rates
        </span>
        <div className="no-scrollbar flex flex-1 items-center overflow-x-auto divide-x divide-white/10 whitespace-nowrap">
          {items}
        </div>
      </div>
    </div>
  )
}
