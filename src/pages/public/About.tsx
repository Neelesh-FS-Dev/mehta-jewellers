import { motion } from 'framer-motion'
import { Award, Gem, HeartHandshake, Sparkles } from 'lucide-react'
import { useGallery } from '@/hooks/useGallery'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { SectionHeading } from '@/components/common/SectionHeading'
import { siteConfig } from '@/config/site'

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
      <section className="container-luxe py-20">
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
            <h2 className="mt-3 font-serif text-3xl text-ink lg:text-4xl">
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

      {/* Values */}
      <section className="bg-cream py-20">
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

      {/* Gallery */}
      {gallery && gallery.length > 0 && (
        <section className="container-luxe py-20">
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
