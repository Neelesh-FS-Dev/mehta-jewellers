import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { siteConfig } from '@/config/site'

/** Brand glyphs (lucide v1 removed brand logos for trademark reasons). */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M14 9h3l.5-3H14V4.5c0-.8.3-1.5 1.5-1.5H18V.2C17.5.1 16.3 0 15 0c-2.7 0-4.5 1.6-4.5 4.6V6H7.5v3H10.5v9H14V9Z" />
    </svg>
  )
}
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .7 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .3-4.5 31 31 0 0 0-.3-4.5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
    </svg>
  )
}

export function Footer() {
  const { address } = siteConfig
  return (
    <footer className="mt-24 bg-ink text-ivory/80">
      <div className="container-luxe grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold text-ivory">
              Mehta
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.4em] text-gold">
              Jewellers
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            {siteConfig.tagline}. Crafting heirlooms in gold, diamond and silver
            for generations.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: InstagramIcon, href: siteConfig.socials.instagram },
              { Icon: FacebookIcon, href: siteConfig.socials.facebook },
              { Icon: YoutubeIcon, href: siteConfig.socials.youtube },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Explore
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/collections', label: 'Collections' },
              { to: '/about', label: 'About Us' },
              { to: '/appointment', label: 'Book Appointment' },
              { to: '/contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-ivory/60 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit */}
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Visit Us
          </h4>
          <ul className="space-y-4 text-sm text-ivory/60">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                {address.line1}, {address.line2}
                <br />
                {address.city}, {address.state} {address.pincode}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="size-4 shrink-0 text-gold" />
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="hover:text-gold"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="size-4 shrink-0 text-gold" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Showroom Hours
          </h4>
          <ul className="space-y-3 text-sm text-ivory/60">
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>
                  <span className="block text-ivory/80">{h.day}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-2 py-5 text-xs text-ivory/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Crafted with care ·{' '}
            <Link to="/admin" className="hover:text-gold">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
