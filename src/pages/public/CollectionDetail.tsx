import { useParams } from 'react-router-dom'
import { useCollectionBySlug } from '@/hooks/useCollections'
import { useProductsByCollection } from '@/hooks/useProducts'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { ProductGrid } from '@/components/product/ProductGrid'

export default function CollectionDetail() {
  const { slug = '' } = useParams()
  const { data: collection } = useCollectionBySlug(slug)
  const { data: products, isLoading } = useProductsByCollection(slug)

  const title = collection?.name ?? 'Collection'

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

      <section className="container-luxe py-16">
        <ProductGrid
          products={products}
          loading={isLoading}
          emptyTitle="No pieces in this collection yet"
          emptyDescription="Check back soon — new designs are added regularly."
        />
      </section>
    </>
  )
}
