import { cn } from '@/utils/cn'
import logoUrl from '@/assets/logo.jpg'

/**
 * The Mehta Jewellers logo mark — the brand image rendered as a rounded badge.
 * The logo ships on a deep-wine background, so a rounded badge reads as an
 * intentional "coin" on any surface (light or dark).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logoUrl}
      alt="Mehta Jewellers"
      width={88}
      height={88}
      className={cn('rounded-xl object-cover', className)}
    />
  )
}

interface LogoProps {
  /** 'dark' = for light backgrounds (ink text); 'light' = for dark backgrounds (cream text). */
  variant?: 'dark' | 'light'
  showText?: boolean
  className?: string
}

export function Logo({
  variant = 'dark',
  showText = true,
  className,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="size-12 shrink-0 shadow-sm ring-1 ring-gold/30" />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-serif text-xl font-semibold tracking-tight',
              variant === 'light' ? 'text-ivory' : 'text-ink',
            )}
          >
            Mehta
          </span>
          <span className="text-[0.55rem] uppercase tracking-[0.38em] text-gold">
            Jewellers
          </span>
        </span>
      )}
    </span>
  )
}
