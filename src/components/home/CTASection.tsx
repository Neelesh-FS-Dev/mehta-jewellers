import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, CalendarCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { buildWhatsAppLink } from '@/lib/whatsapp'

export function CTASection() {
  return (
    <section className="container-luxe py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center sm:px-12"
      >
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-rose/10 blur-3xl" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl text-ivory sm:text-4xl lg:text-5xl">
            Visit Our Showroom for a Personal Experience
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-ivory/60">
            Book a private appointment with our jewellery consultants, or send us
            a message on WhatsApp — we're here to help you find the perfect piece.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/appointment">
              <Button variant="gold" size="lg">
                <CalendarCheck className="size-5" />
                Book Appointment
              </Button>
            </Link>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="border-ivory/30 text-ivory hover:bg-ivory/10"
              >
                <MessageCircle className="size-5" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
