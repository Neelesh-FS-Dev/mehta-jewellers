import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { Button } from '@/components/ui/Button'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      {/* Decorative gradient + texture */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-charcoal-800 to-ink" />
        <div className="absolute -right-32 top-1/4 size-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 size-80 rounded-full bg-rose/10 blur-3xl" />
      </div>

      <div className="container-luxe grid min-h-[88vh] items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-block text-xs font-semibold uppercase tracking-[0.4em] text-gold"
          >
            Est. Heritage · Handcrafted
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
          >
            Timeless Elegance in{' '}
            <span className="text-gold-gradient italic">Gold & Diamonds</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ivory/70"
          >
            Discover {siteConfig.name}'s curated collections of handcrafted
            jewellery — where heritage craftsmanship meets contemporary design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link to="/collections">
              <Button variant="gold" size="lg">
                Explore Collections
                <ArrowRight className="size-5" />
              </Button>
            </Link>
            <Link to="/appointment">
              <Button
                variant="outline"
                size="lg"
                className="border-ivory/30 text-ivory hover:bg-ivory/10"
              >
                <CalendarCheck className="size-5" />
                Book Appointment
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Image panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] border border-gold/30 shadow-[var(--shadow-gold)]">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80"
              alt="Handcrafted gold jewellery"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-6 bottom-10 rounded-2xl border border-white/10 bg-ink/70 px-5 py-4 backdrop-blur"
          >
            <p className="text-xs uppercase tracking-wider text-gold">
              Certified
            </p>
            <p className="font-serif text-lg text-ivory">Hallmarked Gold</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
