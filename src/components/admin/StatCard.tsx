import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  to?: string
  highlight?: boolean
  hint?: string
}

export function StatCard({
  label,
  value,
  icon: Icon,
  to,
  highlight,
  hint,
}: StatCardProps) {
  const content = (
    <div
      className={cn(
        'flex items-center gap-4 rounded-2xl border bg-white p-5 transition-all',
        highlight
          ? 'border-gold/40 shadow-[var(--shadow-gold)]'
          : 'border-charcoal-100 hover:border-gold/30 hover:shadow-sm',
      )}
    >
      <div
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-xl',
          highlight ? 'bg-gold text-ink' : 'bg-gold/10 text-gold',
        )}
      >
        <Icon className="size-6" />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-semibold text-ink">{value}</p>
        <p className="truncate text-sm text-charcoal-400">{label}</p>
        {hint && <p className="text-xs text-gold-dark">{hint}</p>}
      </div>
    </div>
  )

  return to ? <Link to={to}>{content}</Link> : content
}
