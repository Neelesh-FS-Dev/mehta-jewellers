import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/Button'

const links = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-charcoal-100 bg-ivory/90 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <nav className="container-luxe flex h-18 items-center justify-between py-3">
        {/* Logo */}
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-tight text-ink">
            Mehta
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.4em] text-gold">
            Jewellers
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative text-sm font-medium tracking-wide transition-colors',
                    'after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300',
                    isActive
                      ? 'text-ink after:w-full'
                      : 'text-charcoal-500 after:w-0 hover:text-ink hover:after:w-full',
                  )
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="flex items-center gap-1.5 text-sm text-charcoal-500 transition-colors hover:text-ink"
          >
            <Phone className="size-4" />
            {siteConfig.phoneDisplay}
          </a>
          <Link to="/appointment">
            <Button variant="gold" size="sm">
              Book Appointment
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-charcoal-100 bg-ivory md:hidden"
          >
            <ul className="container-luxe flex flex-col gap-1 py-4">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-lg px-3 py-2.5 text-base font-medium',
                        isActive
                          ? 'bg-gold/10 text-ink'
                          : 'text-charcoal-600 hover:bg-charcoal-100',
                      )
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 px-1">
                <Link to="/appointment" onClick={closeMenu}>
                  <Button variant="gold" fullWidth>
                    Book Appointment
                  </Button>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
