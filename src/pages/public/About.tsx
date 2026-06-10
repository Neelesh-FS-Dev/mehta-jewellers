import { motion } from 'framer-motion'
import {
  Award,
  BadgeCheck,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useGallery } from '@/hooks/useGallery'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { SectionHeading } from '@/components/common/SectionHeading'
import { siteConfig } from '@/config/site'

const milestones = [
  {
    year: '1985',
    title: 'A Family Begins',
    body: 'Mehta Jewellers opens its first modest showroom, built on honesty and craftsmanship.',
  },
  {
    year: '1998',
    title: 'The Bridal Legacy',
    body: 'Our signature bridal collections establish us as a name families trust for their most precious moments.',
  },
  {
    year: '2010',
    title: 'Certified Excellence',
    body: 'We adopt BIS hallmarking and certified diamonds across our entire catalogue.',
  },
  {
    year: 'Today',
    title: 'Heritage Meets Modern',
    body: 'Three generations on, we blend timeless artistry with contemporary design and service.',
  },
]

const certifications = [
  { icon: BadgeCheck, label: 'BIS Hallmarked Gold' },
  { icon: ShieldCheck, label: 'IGI / GIA Certified Diamonds' },
  { icon: Award, label: 'Award-Winning Craftsmanship' },
  { icon: Gem, label: 'Ethically Sourced Gemstones' },
]

const values = [
  {
    icon: Gem,
    title: 'Master Craftsmanship',
    body: 'Every piece is handcrafted by skilled artisans with decades of experience.',
  },
  {
    icon: Award,
    title: 'Certified Purity',
    body: 'All our gold is hallmarked and our diamonds are certified for authenticity.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted by Generations',
    body: 'A family name built on honesty, transparency and lasting relationships.',
  },
  {
    icon: Sparkles,
    title: 'Timeless Designs',
    body: 'A blend of heritage motifs and contemporary aesthetics for every occasion.',
  },
]

export default function About() {
  const { data: gallery } = useGallery()

  return (
    <>
      <SEO
        title="About Us"
        description={`Learn the story behind ${siteConfig.name} — our heritage, craftsmanship and commitment to quality.`}
        path="/about"
      />
      <PageHero
        eyebrow="Our Story"
        title="About Mehta Jewellers"
        subtitle="A legacy of fine jewellery, crafted with passion and precision."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Story */}
      <section className="container-luxe section-py">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Since Our Beginning
            </span>
            <h2 className="mt-3 font-serif text-fluid-4xl text-ink">
              Crafting Heirlooms That Last Generations
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-charcoal-500">
              <p>
                {siteConfig.name} began with a simple belief — that jewellery is
                not merely an ornament, but a treasured memory passed from one
                generation to the next. Every creation in our showroom reflects
                this philosophy.
              </p>
              <p>
                From intricate bridal sets to everyday elegance, our artisans
                pour heart and heritage into every design. We source the finest
                hallmarked gold and certified diamonds, ensuring each piece meets
                the highest standards of purity and beauty.
              </p>
              <p>
                Walk into our showroom and experience jewellery the way it was
                meant to be — personal, transparent, and unforgettable.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/20"
          >
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"
              alt="Jewellery craftsmanship"
              className="size-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Heritage timeline */}
      <section className="bg-ink text-ivory">
        <div className="container-luxe section-py">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Our Journey
            </span>
            <h2 className="text-fluid-4xl text-ivory">A Legacy in the Making</h2>
            <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-gold to-gold-light" />
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="font-serif text-fluid-3xl text-gold-gradient">
                  {m.year}
                </p>
                <h3 className="mt-2 font-serif text-lg text-ivory">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                  {m.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream section-py">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Mehta Promise"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-charcoal-100 bg-white p-6 text-center"
              >
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <v.icon className="size-6" />
                </div>
                <h3 className="font-serif text-xl text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-charcoal-500">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="container-luxe section-py-sm">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                <c.icon className="size-7" />
              </div>
              <p className="text-sm font-medium text-charcoal-600">{c.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      {gallery && gallery.length > 0 && (
        <section className="container-luxe section-py">
          <SectionHeading
            eyebrow="A Glimpse"
            title="Our Gallery"
            subtitle="Moments and masterpieces from the world of Mehta Jewellers."
          />
          <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
            {gallery.map((g, i) => (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                className="overflow-hidden rounded-2xl"
              >
                <img
                  src={g.image_url}
                  alt={g.title ?? 'Gallery image'}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className="w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
