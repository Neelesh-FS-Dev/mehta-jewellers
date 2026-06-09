import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderOpen } from 'lucide-react'
import { useCollections } from '@/hooks/useCollections'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { Skeleton } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/common/EmptyState'

export default function Collections() {
  const { data: collections, isLoading } = useCollections()

  return (
    <>
      <SEO
        title="Collections"
        description="Browse Mehta Jewellers' curated jewellery collections — bridal, diamond, gold and silver."
        path="/collections"
      />
      <PageHero
        eyebrow="Our Range"
        title="Collections"
        subtitle="Each collection tells a story of craftsmanship, heritage and timeless beauty."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Collections' }]}
      />

      <section className="container-luxe py-16">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-2xl" />
            ))}
          </div>
        ) : !collections || collections.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No collections yet"
            description="Collections will appear here once added in the admin dashboard."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Link
                  to={`/collections/${c.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-ink"
                >
                  {c.image_url ? (
                    <img
                      src={c.image_url}
                      alt={c.name}
                      className="size-full object-cover opacity-85 transition-all duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-charcoal-700 to-ink text-gold/30">
                      <FolderOpen className="size-14" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif text-2xl text-ivory">{c.name}</h3>
                    {c.description && (
                      <p className="mt-1 line-clamp-2 text-sm text-ivory/60">
                        {c.description}
                      </p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold">
                      View collection <ArrowUpRight className="size-4" />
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
