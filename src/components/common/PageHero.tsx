import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  crumbs?: Crumb[]
}

/** Compact page header used across interior public pages. */
export function PageHero({ eyebrow, title, subtitle, crumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-center text-ivory sm:py-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-20 top-0 size-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -right-20 bottom-0 size-72 rounded-full bg-rose/10 blur-3xl" />
      </div>
      <div className="container-luxe">
        {eyebrow && (
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            {eyebrow}
          </span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl text-ivory sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl text-ivory/60">{subtitle}</p>
        )}
        {crumbs && (
          <nav className="mt-6 flex items-center justify-center gap-1 text-sm text-ivory/50">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3.5" />}
                {c.to ? (
                  <Link to={c.to} className="hover:text-gold">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}
