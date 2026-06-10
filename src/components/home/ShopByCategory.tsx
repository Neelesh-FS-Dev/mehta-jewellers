import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useCategories } from '@/hooks/useCategories'
import { SectionHeading } from '@/components/common/SectionHeading'
import { SafeImage } from '@/components/common/SafeImage'
import { Skeleton } from '@/components/ui/Spinner'

export function ShopByCategory() {
  const { data: categories, isLoading } = useCategories()

  if (!isLoading && (!categories || categories.length === 0)) return null

  return (
    <section className="container-luxe section-py">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Browse by Type"
          title="Shop by Category"
          subtitle="Find exactly what you're looking for — from everyday studs to bridal sets."
          className="!mx-0"
        />
        <Link
          to="/categories"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-gold-dark hover:text-gold"
        >
          View all categories <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-4 sm:gap-6 lg:grid-cols-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <Skeleton className="aspect-square w-full rounded-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            ))
          : categories?.slice(0, 12).map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              >
                <Link
                  to={`/categories/${c.slug}`}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-full border border-charcoal-100 bg-cream ring-gold/0 transition-all duration-300 group-hover:ring-2 group-hover:ring-gold/40">
                    <SafeImage
                      src={c.image_url}
                      alt={c.name}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <span className="text-sm font-medium text-charcoal-600 transition-colors group-hover:text-ink">
                    {c.name}
                  </span>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  )
}
