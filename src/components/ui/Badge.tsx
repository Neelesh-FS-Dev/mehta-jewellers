import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'gold' | 'neutral' | 'green' | 'amber' | 'red' | 'blue'

const tones: Record<Tone, string> = {
  gold: 'bg-gold/15 text-gold-dark',
  neutral: 'bg-charcoal-100 text-charcoal-600',
  green: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  red: 'bg-red-100 text-red-700',
  blue: 'bg-blue-100 text-blue-700',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone
}

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
      {...props}
    />
  )
}
