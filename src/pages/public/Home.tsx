import { SEO } from '@/components/common/SEO'
import { Hero } from '@/components/home/Hero'
import { ShopByCategory } from '@/components/home/ShopByCategory'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { RateBanner } from '@/components/home/RateBanner'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { CraftProcess } from '@/components/home/CraftProcess'
import { StatsStrip } from '@/components/home/StatsStrip'
import { TestimonialSlider } from '@/components/home/TestimonialSlider'
import { FAQ } from '@/components/home/FAQ'
import { CTASection } from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <ShopByCategory />
      <FeaturedCollections />
      <RateBanner />
      <FeaturedProducts />
      <WhyChooseUs />
      <CraftProcess />
      <StatsStrip />
      <TestimonialSlider />
      <FAQ />
      <CTASection />
    </>
  )
}
