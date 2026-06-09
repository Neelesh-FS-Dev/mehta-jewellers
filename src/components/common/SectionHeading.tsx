import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl sm:text-4xl lg:text-5xl',
          light ? 'text-ivory' : 'text-ink',
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          'mt-4 h-px w-20 bg-gradient-to-r from-gold to-gold-light',
          align === 'center' && 'mx-auto',
        )}
      />
      {subtitle && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed',
            light ? 'text-ivory/70' : 'text-charcoal-500',
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
