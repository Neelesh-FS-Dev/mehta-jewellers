import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Gem, ShieldCheck, Sparkles } from 'lucide-react'
import { useProductBySlug } from '@/hooks/useProducts'
import { SEO } from '@/components/common/SEO'
import { PageLoader } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProductGallery } from '@/components/product/ProductGallery'
import { InquiryButtons } from '@/components/product/InquiryButtons'
import { ProductInquiryForm } from '@/components/product/ProductInquiryForm'
import { formatWeight } from '@/utils/format'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, isError } = useProductBySlug(slug)

  if (isLoading) return <PageLoader label="Loading piece…" />

  if (isError || !product) {
    return (
      <div className="container-luxe py-24">
        <EmptyState
          icon={Gem}
          title="Product not found"
          description="This piece may have been removed or the link is incorrect."
          action={
            <Link to="/collections">
              <Button variant="gold">Browse Collections</Button>
            </Link>
          }
        />
      </div>
    )
  }

  const specs = [
    { label: 'Material', value: product.material },
    { label: 'Purity', value: product.purity },
    { label: 'Weight', value: formatWeight(product.weight_grams) },
    { label: 'Gender', value: product.gender },
  ].filter((s) => s.value && s.value !== '—')

  return (
    <>
      <SEO
        title={product.meta_title ?? product.name}
        description={
          product.meta_description ??
          product.description ??
          `${product.name} — handcrafted jewellery at Mehta Jewellers.`
        }
        path={`/product/${product.slug}`}
        type="product"
        image={product.product_images?.[0]?.image_url}
      />

      <div className="container-luxe py-10">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-1 text-sm text-charcoal-400">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link to="/collections" className="hover:text-gold">
            Collections
          </Link>
          {product.collection && (
            <>
              <ChevronRight className="size-3.5" />
              <Link
                to={`/collections/${product.collection.slug}`}
                className="hover:text-gold"
              >
                {product.collection.name}
              </Link>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery
            images={product.product_images ?? []}
            name={product.name}
          />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {product.collection && (
              <Badge tone="gold" className="mb-3">
                {product.collection.name}
              </Badge>
            )}
            <h1 className="font-serif text-4xl text-ink lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-medium text-gold-dark">
              {product.price_label ?? 'Price on Request'}
            </p>

            {product.description && (
              <p className="mt-6 leading-relaxed text-charcoal-500">
                {product.description}
              </p>
            )}

            {/* Specs */}
            {specs.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-charcoal-100 bg-white p-5">
                {specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs uppercase tracking-wider text-charcoal-400">
                      {s.label}
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-charcoal-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-gold" /> Hallmarked &amp;
                Certified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-4 text-gold" /> Handcrafted Finish
              </span>
            </div>

            <div className="mt-8">
              <InquiryButtons product={product} />
            </div>
          </motion.div>
        </div>

        {/* Inquiry form */}
        <div className="mx-auto mt-20 max-w-2xl">
          <div className="hairline mb-12" />
          <div className="text-center">
            <h2 className="font-serif text-3xl text-ink">
              Interested in this piece?
            </h2>
            <p className="mt-2 text-charcoal-500">
              Send us a quick inquiry and our team will get back to you with
              details and availability.
            </p>
          </div>
          <div className="mt-8 rounded-2xl border border-charcoal-100 bg-white p-6 sm:p-8">
            <ProductInquiryForm
              productId={product.id}
              productName={product.name}
            />
          </div>
        </div>
      </div>
    </>
  )
}
