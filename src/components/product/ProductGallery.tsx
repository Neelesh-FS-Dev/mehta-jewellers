import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gem } from 'lucide-react'
import type { ProductImage } from '@/types/models'
import { cn } from '@/utils/cn'

export function ProductGallery({
  images,
  name,
}: {
  images: ProductImage[]
  name: string
}) {
  const sorted = [...images].sort(
    (a, b) =>
      Number(b.is_primary) - Number(a.is_primary) ||
      a.sort_order - b.sort_order,
  )
  const [active, setActive] = useState(0)
  const current = sorted[active]

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-charcoal-100 bg-cream">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.img
              key={current.id}
              src={current.image_url}
              alt={current.alt ?? name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden'
              }}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-gold/40">
              <Gem className="size-20" />
            </div>
          )}
        </AnimatePresence>
      </div>

      {sorted.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={cn(
                'aspect-square overflow-hidden rounded-lg border-2 transition-colors',
                i === active ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <img
                src={img.image_url}
                alt={img.alt ?? `${name} ${i + 1}`}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
