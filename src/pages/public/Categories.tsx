import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Gem } from 'lucide-react'
import { useCategories } from '@/hooks/useCategories'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { SafeImage } from '@/components/common/SafeImage'
import { Skeleton } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/common/EmptyState'

export default function Categories() {
  const { data: categories, isLoading } = useCategories()

  return (
    <>
      <SEO
        title="Shop by Category"
        description="Browse Mehta Jewellers by type — rings, necklaces, earrings, bangles, bracelets, pendants, chains and more."
        path="/categories"
      />
      <PageHero
        eyebrow="Find Your Piece"
        title="Shop by Category"
        subtitle="Explore our craftsmanship by jewellery type — from everyday studs to statement bridal sets."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Categories' }]}
      />

      <section className="container-luxe section-py">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-2xl" />
            ))}
          </div>
        ) : !categories || categories.length === 0 ? (
          <EmptyState
            icon={Gem}
            title="No categories yet"
            description="Categories will appear here once added in the admin dashboard."
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 5) * 0.06 }}
              >
                <Link
                  to={`/categories/${c.slug}`}
                  className="group relative block aspect-square overflow-hidden rounded-2xl bg-ink"
                >
                  <SafeImage
                    src={c.image_url}
                    alt={c.name}
                    className="opacity-80 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-serif text-lg text-ivory">{c.name}</h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-gold opacity-0 transition-opacity group-hover:opacity-100">
                      Explore <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
