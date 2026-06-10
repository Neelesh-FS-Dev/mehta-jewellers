import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCategoryBySlug } from '@/hooks/useCategories'
import { useProductsByCategory } from '@/hooks/useProducts'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { ProductGrid } from '@/components/product/ProductGrid'
import { FilterTabs, type FilterOption } from '@/components/product/FilterTabs'

export default function CategoryDetail() {
  const { slug = '' } = useParams()
  const { data: category } = useCategoryBySlug(slug)
  const { data: products, isLoading } = useProductsByCategory(slug)
  const [collection, setCollection] = useState('all')

  const title = category?.name ?? 'Category'

  // Derive collection filter options from the products in this category.
  const options = useMemo<FilterOption[]>(() => {
    if (!products) return []
    const map = new Map<string, { label: string; count: number }>()
    for (const p of products) {
      if (!p.collection) continue
      const entry = map.get(p.collection.slug)
      if (entry) entry.count += 1
      else map.set(p.collection.slug, { label: p.collection.name, count: 1 })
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
    if (collection === 'all') return products
    return products.filter((p) => p.collection?.slug === collection)
  }, [products, collection])

  return (
    <>
      <SEO
        title={title}
        description={
          category?.description ??
          `Explore ${title} at Mehta Jewellers.`
        }
        path={`/categories/${slug}`}
      />
      <PageHero
        eyebrow="Category"
        title={title}
        subtitle={category?.description ?? undefined}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: title },
        ]}
      />

      <section className="container-luxe section-py">
        {options.length > 1 && (
          <FilterTabs
            options={options}
            active={collection}
            onChange={setCollection}
            className="mb-8"
          />
        )}
        <ProductGrid
          products={visible}
          loading={isLoading}
          emptyTitle="No pieces in this category yet"
          emptyDescription="Check back soon — new designs are added regularly."
        />
      </section>
    </>
  )
}
