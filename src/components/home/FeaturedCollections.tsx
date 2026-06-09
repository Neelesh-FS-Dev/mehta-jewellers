import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderOpen } from 'lucide-react'
import { useFeaturedCollections } from '@/hooks/useCollections'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Skeleton } from '@/components/ui/Spinner'

export function FeaturedCollections() {
  const { data: collections, isLoading } = useFeaturedCollections()

  return (
    <section className="container-luxe py-20">
      <SectionHeading
        eyebrow="Curated For You"
        title="Signature Collections"
        subtitle="Explore our most-loved jewellery families, each crafted with a distinct character."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
          ))}

        {collections?.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link
              to={`/collections/${c.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-ink"
            >
              {c.image_url ? (
                <img
                  src={c.image_url}
                  alt={c.name}
                  className="size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-gradient-to-br from-charcoal-700 to-ink text-gold/30">
                  <FolderOpen className="size-12" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-serif text-2xl text-ivory">{c.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1 text-sm text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View collection <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {!isLoading && collections && collections.length > 0 && (
        <div className="mt-10 text-center">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:text-gold hover:underline"
          >
            View all collections <ArrowUpRight className="size-4" />
          </Link>
        </div>
      )}
    </section>
  )
}
