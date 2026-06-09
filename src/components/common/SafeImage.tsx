import { useState, type ImgHTMLAttributes } from 'react'
import { Gem } from 'lucide-react'
import { cn } from '@/utils/cn'

interface SafeImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null
  /** Wrapper classes (the fallback fills this box). */
  wrapperClassName?: string
}

/**
 * Image that gracefully degrades to a branded placeholder when `src` is missing
 * or fails to load (e.g. a stale external URL) — no broken-image icons.
 */
export function SafeImage({
  src,
  alt = '',
  className,
  wrapperClassName,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false)
  const show = src && !failed

  return (
    <div className={cn('relative size-full overflow-hidden bg-cream', wrapperClassName)}>
      {show ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={cn('size-full object-cover', className)}
          {...props}
        />
      ) : (
        <div className="flex size-full items-center justify-center text-gold/30">
          <Gem className="size-1/4 min-h-8 min-w-8" />
        </div>
      )}
    </div>
  )
}
