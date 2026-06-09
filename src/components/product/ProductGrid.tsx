import type { ProductWithImages } from '@/types/models'
import { ProductCard } from './ProductCard'
import { Skeleton } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/common/EmptyState'
import { Gem } from 'lucide-react'

interface ProductGridProps {
  products?: ProductWithImages[]
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string
}

export function ProductGrid({
  products,
  loading,
  emptyTitle = 'No products yet',
  emptyDescription = 'New pieces are being added. Please check back soon.',
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-square w-full rounded-2xl" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={Gem}
        title={emptyTitle}
        description={emptyDescription}
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}
