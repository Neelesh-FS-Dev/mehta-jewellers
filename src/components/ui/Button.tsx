import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'dark' | 'danger'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-ivory hover:bg-charcoal-800 focus-visible:ring-ink/40',
  gold: 'btn-shimmer text-ink font-medium shadow-[var(--shadow-gold)] hover:brightness-105 focus-visible:ring-gold/50',
  outline:
    'border border-gold/60 text-ink hover:bg-gold/10 focus-visible:ring-gold/40',
  ghost: 'text-charcoal-700 hover:bg-charcoal-100 focus-visible:ring-charcoal-300',
  dark: 'bg-charcoal-800 text-ivory hover:bg-charcoal-700 border border-white/5',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-400',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-sans tracking-wide transition-all duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  ),
)
Button.displayName = 'Button'
