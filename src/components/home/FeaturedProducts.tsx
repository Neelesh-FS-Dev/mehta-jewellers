import { useFeaturedProducts } from '@/hooks/useProducts'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductGrid } from '@/components/product/ProductGrid'

export function FeaturedProducts() {
  const { data, isLoading } = useFeaturedProducts(8)

  if (!isLoading && (!data || data.length === 0)) return null

  return (
    <section className="container-luxe section-py">
      <SectionHeading
        eyebrow="Handpicked"
        title="Featured Pieces"
        subtitle="A glimpse of the craftsmanship that defines Mehta Jewellers."
      />
      <div className="mt-12">
        <ProductGrid products={data} loading={isLoading} />
      </div>
    </section>
  )
}
