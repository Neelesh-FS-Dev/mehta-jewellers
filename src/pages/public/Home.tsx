import { SEO } from '@/components/common/SEO'
import { Hero } from '@/components/home/Hero'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { RateBanner } from '@/components/home/RateBanner'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { TestimonialSlider } from '@/components/home/TestimonialSlider'
import { CTASection } from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <FeaturedCollections />
      <RateBanner />
      <FeaturedProducts />
      <TestimonialSlider />
      <CTASection />
    </>
  )
}
