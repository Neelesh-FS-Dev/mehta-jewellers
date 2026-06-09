import { siteConfig } from '@/config/site'

interface WhatsAppMessageOptions {
  productName?: string
  productUrl?: string
  customMessage?: string
}

/**
 * Builds a wa.me deep link with a pre-filled message.
 * Works on both mobile (opens app) and desktop (opens WhatsApp Web).
 */
export function buildWhatsAppLink({
  productName,
  productUrl,
  customMessage,
}: WhatsAppMessageOptions = {}): string {
  let message = customMessage

  if (!message) {
    if (productName) {
      message =
        `Hello ${siteConfig.name}, I'm interested in *${productName}*.` +
        (productUrl ? `\n${productUrl}` : '') +
        `\nCould you please share more details?`
    } else {
      message = `Hello ${siteConfig.name}, I'd like to know more about your jewellery collections.`
    }
  }

  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`
}

/** Opens WhatsApp in a new tab. */
export function openWhatsApp(options?: WhatsAppMessageOptions): void {
  window.open(buildWhatsAppLink(options), '_blank', 'noopener,noreferrer')
}
