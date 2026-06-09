import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gem } from 'lucide-react'
import type { ProductWithImages } from '@/types/models'
import { Badge } from '@/components/ui/Badge'

function primaryImage(p: ProductWithImages): string | null {
  const imgs = p.product_images ?? []
  return (imgs.find((i) => i.is_primary) ?? imgs[0])?.image_url ?? null
}

export function ProductCard({
  product,
  index = 0,
}: {
  product: ProductWithImages
  index?: number
}) {
  const img = primaryImage(product)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        to={`/product/${product.slug}`}
        className="group block overflow-hidden rounded-2xl border border-charcoal-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxe)]"
      >
        <div className="relative aspect-square overflow-hidden bg-cream">
          {img ? (
            <img
              src={img}
              alt={product.name}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-gold/40">
              <Gem className="size-12" />
            </div>
          )}
          {product.is_featured && (
            <Badge tone="gold" className="absolute left-3 top-3">
              Featured
            </Badge>
          )}
        </div>
        <div className="p-4">
          {product.collection && (
            <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-gold">
              {product.collection.name}
            </span>
          )}
          <h3 className="mt-1 truncate font-serif text-lg text-ink">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-charcoal-400">
              {[product.purity, product.material].filter(Boolean).join(' · ') ||
                'Fine Jewellery'}
            </span>
            <span className="text-sm font-medium text-gold-dark">
              {product.price_label ?? 'On Request'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
