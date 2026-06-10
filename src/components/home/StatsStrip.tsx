import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface Stat {
  value: number
  suffix?: string
  label: string
}

const stats: Stat[] = [
  { value: 40, suffix: '+', label: 'Years of Heritage' },
  { value: 25000, suffix: '+', label: 'Happy Customers' },
  { value: 1200, suffix: '+', label: 'Unique Designs' },
  { value: 50, suffix: '+', label: 'Master Artisans' },
]

function formatValue(n: number): string {
  return Math.round(n).toLocaleString('en-IN')
}

/** Counts up from 0 to `value` once it scrolls into view. */
function CountUp({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    let raf = 0
    let start: number | null = null

    const tick = (ts: number) => {
      if (start === null) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // easeOutCubic for a natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {formatValue(display)}
      {suffix}
    </span>
  )
}

export function StatsStrip() {
  return (
    <section className="container-luxe">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gold/20 bg-gold/20 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-ivory px-6 py-10 text-center"
          >
            <p className="font-serif text-fluid-3xl text-gold-gradient">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-wider text-charcoal-500">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
