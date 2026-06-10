import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Gem,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'

const reasons = [
  {
    icon: BadgeCheck,
    title: 'BIS Hallmarked',
    body: 'Every gold piece is BIS hallmarked for guaranteed, certified purity.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Diamonds',
    body: 'Diamonds come with IGI / GIA certification you can verify.',
  },
  {
    icon: RefreshCw,
    title: 'Lifetime Exchange',
    body: 'Exchange or upgrade your jewellery anytime at fair, transparent value.',
  },
  {
    icon: Gem,
    title: 'Transparent Pricing',
    body: 'Clear making charges and live metal rates — no hidden costs.',
  },
  {
    icon: Sparkles,
    title: 'Free Cleaning',
    body: 'Complimentary lifetime polishing and cleaning for every purchase.',
  },
  {
    icon: Truck,
    title: 'Insured Delivery',
    body: 'Safe, fully insured doorstep delivery across India.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-ink text-ivory">
      <div className="container-luxe section-py">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            The Mehta Promise
          </span>
          <h2 className="text-fluid-4xl text-ivory">Why Choose Us</h2>
          <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-gold to-gold-light" />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <r.icon className="size-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-ivory">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ivory/60">
                  {r.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
