/**
 * Central site configuration.
 * Update these placeholders with the showroom's real details.
 */
export const siteConfig = {
  name: 'Mehta Jewellers',
  tagline: 'Timeless Elegance in Gold & Diamonds',
  description:
    'Mehta Jewellers crafts timeless gold, diamond and silver jewellery. Explore our curated collections, check live gold rates, and book a personal showroom appointment.',
  url: 'https://mehtajewellers.example.com',

  // ─── Contact ───────────────────────────────────────────────
  // WhatsApp number in international format WITHOUT '+' or spaces.
  whatsappNumber: '919999999999',
  phoneDisplay: '+91 99999 99999',
  phoneHref: '+919999999999',
  email: 'contact@mehtajewellers.example.com',

  // ─── Address ───────────────────────────────────────────────
  address: {
    line1: '123 Jewel Bazaar Road',
    line2: 'M.G. Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    country: 'India',
  },
  // Embed URL for Google Maps iframe (replace with your location)
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.8!3d19.07',
  mapLink: 'https://maps.google.com/?q=Mehta+Jewellers',

  // ─── Hours ─────────────────────────────────────────────────
  hours: [
    { day: 'Monday – Saturday', time: '10:30 AM – 8:30 PM' },
    { day: 'Sunday', time: '11:00 AM – 6:00 PM' },
  ],

  // ─── Socials ───────────────────────────────────────────────
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },

  // ─── Appointment booking windows ───────────────────────────
  appointmentSlots: [
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
  ],
} as const

export type SiteConfig = typeof siteConfig
