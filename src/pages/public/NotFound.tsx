import { Link } from 'react-router-dom'
import { Gem } from 'lucide-react'
import { SEO } from '@/components/common/SEO'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" noIndex />
      <section className="container-luxe flex min-h-[70dvh] flex-col items-center justify-center text-center">
        <Gem className="size-14 text-gold/40" />
        <p className="mt-6 font-serif text-7xl text-ink">404</p>
        <h1 className="mt-2 font-serif text-2xl text-ink">Page Not Found</h1>
        <p className="mt-3 max-w-sm text-charcoal-500">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="mt-8 flex gap-3">
          <Link to="/">
            <Button variant="gold">Back to Home</Button>
          </Link>
          <Link to="/collections">
            <Button variant="outline">Browse Collections</Button>
          </Link>
        </div>
      </section>
    </>
  )
}
