import { motion } from 'framer-motion'
import { PencilRuler, Diamond, Hammer, BadgeCheck } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'

const steps = [
  {
    icon: PencilRuler,
    title: 'Design',
    body: 'Our designers sketch each piece, blending heritage motifs with modern lines.',
  },
  {
    icon: Diamond,
    title: 'Source',
    body: 'We hand-pick hallmarked gold and certified, ethically sourced gemstones.',
  },
  {
    icon: Hammer,
    title: 'Handcraft',
    body: 'Master artisans shape, set and polish every detail by hand.',
  },
  {
    icon: BadgeCheck,
    title: 'Certify & Deliver',
    body: 'Each creation is hallmarked, certified and presented to you with care.',
  },
]

export function CraftProcess() {
  return (
    <section className="bg-cream section-py">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="How We Craft"
          title="From Sketch to Sparkle"
          subtitle="Every Mehta creation passes through four careful stages of craftsmanship."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-white text-gold shadow-[var(--shadow-gold)]">
                <s.icon className="size-7" />
                <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-ink font-serif text-xs text-gold">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-serif text-xl text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
