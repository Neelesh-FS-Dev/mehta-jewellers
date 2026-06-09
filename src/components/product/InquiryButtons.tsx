import { MessageCircle, Phone } from 'lucide-react'
import type { ProductWithImages } from '@/types/models'
import { siteConfig } from '@/config/site'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { useCreateInquiry } from '@/hooks/useInquiries'
import { Button } from '@/components/ui/Button'

/**
 * Product inquiry actions.
 * The WhatsApp button logs a lightweight inquiry (source: whatsapp) to the DB
 * AND opens WhatsApp with a pre-filled message.
 */
export function InquiryButtons({ product }: { product: ProductWithImages }) {
  const createInquiry = useCreateInquiry()

  const productUrl =
    typeof window !== 'undefined' ? window.location.href : undefined

  const handleWhatsApp = () => {
    // Fire-and-forget lead capture; never block the WhatsApp redirect on it.
    createInquiry.mutate({
      name: 'WhatsApp Lead',
      phone: 'via WhatsApp',
      product_id: product.id,
      subject: `WhatsApp inquiry: ${product.name}`,
      source: 'whatsapp',
    })
    window.open(
      buildWhatsAppLink({ productName: product.name, productUrl }),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        variant="gold"
        size="lg"
        className="flex-1"
        onClick={handleWhatsApp}
      >
        <MessageCircle className="size-5" />
        Inquire on WhatsApp
      </Button>
      <a href={`tel:${siteConfig.phoneHref}`} className="flex-1">
        <Button variant="outline" size="lg" fullWidth>
          <Phone className="size-5" />
          Call Showroom
        </Button>
      </a>
    </div>
  )
}
