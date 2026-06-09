import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useFeaturedTestimonials } from '@/hooks/useTestimonials'
import { SectionHeading } from '@/components/common/SectionHeading'
import { initials } from '@/utils/format'

export function TestimonialSlider() {
  const { data: testimonials } = useFeaturedTestimonials()
  const [index, setIndex] = useState(0)

  if (!testimonials || testimonials.length === 0) return null

  const t = testimonials[index]
  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section className="bg-cream py-20">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Kind Words"
          title="Loved by Our Patrons"
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote className="mx-auto mb-6 size-10 text-gold/40" />
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="mb-5 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">
                "{t.message}"
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                {t.avatar_url ? (
                  <img
                    src={t.avatar_url}
                    alt={t.customer_name}
                    className="size-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-12 items-center justify-center rounded-full bg-gold/15 text-sm font-medium text-gold-dark">
                    {initials(t.customer_name)}
                  </div>
                )}
                <div className="text-left">
                  <p className="font-medium text-ink">{t.customer_name}</p>
                  {t.location && (
                    <p className="text-sm text-charcoal-400">{t.location}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                className="flex size-10 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-500 transition-colors hover:border-gold hover:text-gold"
                aria-label="Previous"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`size-2 rounded-full transition-colors ${
                      i === index ? 'bg-gold' : 'bg-charcoal-200'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                className="flex size-10 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-500 transition-colors hover:border-gold hover:text-gold"
                aria-label="Next"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
