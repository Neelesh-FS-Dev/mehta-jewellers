import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { cn } from '@/utils/cn'

const faqs = [
  {
    q: 'Is your gold BIS hallmarked?',
    a: 'Yes. All our gold jewellery is BIS hallmarked, guaranteeing certified purity. The hallmark details are provided with every purchase.',
  },
  {
    q: 'Are your diamonds certified?',
    a: 'Every diamond piece comes with an IGI or GIA certificate detailing the cut, colour, clarity and carat, which you can independently verify.',
  },
  {
    q: 'Do you offer exchange or buy-back?',
    a: 'We offer a lifetime exchange and a transparent buy-back policy based on the current metal rate and certification.',
  },
  {
    q: 'Can I customise a design?',
    a: 'Absolutely. Book an appointment and our designers will work with you to create a bespoke piece tailored to your vision.',
  },
  {
    q: 'How do I check today’s gold rate?',
    a: 'Live, indicative showroom rates are displayed on our home page and in the rate banner, updated regularly.',
  },
  {
    q: 'Do you deliver across India?',
    a: 'Yes — we offer fully insured, safe doorstep delivery across India for online enquiries and purchases.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="container-luxe section-py">
      <SectionHeading
        eyebrow="Good to Know"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before you visit or enquire."
      />

      <div className="mx-auto mt-12 max-w-3xl divide-y divide-charcoal-100 rounded-2xl border border-charcoal-100 bg-white">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-ink">{item.q}</span>
                <Plus
                  className={cn(
                    'size-5 shrink-0 text-gold transition-transform duration-300',
                    isOpen && 'rotate-45',
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-charcoal-500">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
