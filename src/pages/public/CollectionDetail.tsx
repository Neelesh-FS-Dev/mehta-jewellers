import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCollectionBySlug } from '@/hooks/useCollections'
import { useProductsByCollection } from '@/hooks/useProducts'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { ProductGrid } from '@/components/product/ProductGrid'
import { FilterTabs, type FilterOption } from '@/components/product/FilterTabs'

export default function CollectionDetail() {
  const { slug = '' } = useParams()
  const { data: collection } = useCollectionBySlug(slug)
  const { data: products, isLoading } = useProductsByCollection(slug)
  const [category, setCategory] = useState('all')

  const title = collection?.name ?? 'Collection'

  // Derive category filter tabs from the products in this collection.
  const options = useMemo<FilterOption[]>(() => {
    if (!products) return []
    const map = new Map<string, { label: string; count: number }>()
    for (const p of products) {
      if (!p.category) continue
      const entry = map.get(p.category.slug)
      if (entry) entry.count += 1
      else map.set(p.category.slug, { label: p.category.name, count: 1 })
    }
    return [
      { label: 'All', value: 'all', count: products.length },
      ...Array.from(map.entries()).map(([value, { label, count }]) => ({
        label,
        value,
        count,
      })),
    ]
  }, [products])

  const visible = useMemo(() => {
    if (!products) return products
    if (category === 'all') return products
    return products.filter((p) => p.category?.slug === category)
  }, [products, category])

  return (
    <>
      <SEO
        title={title}
        description={
          collection?.description ??
          `Explore the ${title} collection at Mehta Jewellers.`
        }
        path={`/collections/${slug}`}
      />
      <PageHero
        eyebrow="Collection"
        title={title}
        subtitle={collection?.description ?? undefined}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Collections', to: '/collections' },
          { label: title },
        ]}
      />

      <section className="container-luxe section-py">
        {options.length > 1 && (
          <FilterTabs
            options={options}
            active={category}
            onChange={setCategory}
            className="mb-8"
          />
        )}
        <ProductGrid
          products={visible}
          loading={isLoading}
          emptyTitle="No pieces in this collection yet"
          emptyDescription="Check back soon — new designs are added regularly."
        />
      </section>
    </>
  )
}
