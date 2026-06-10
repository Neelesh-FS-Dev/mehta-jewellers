import { cn } from '@/utils/cn'

export interface FilterOption {
  label: string
  value: string
  count?: number
}

interface FilterTabsProps {
  options: FilterOption[]
  active: string
  onChange: (value: string) => void
  className?: string
}

/** Horizontal scrollable pill tabs for filtering a product grid. */
export function FilterTabs({
  options,
  active,
  onChange,
  className,
}: FilterTabsProps) {
  if (options.length <= 1) return null

  return (
    <div
      className={cn(
        'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0',
        className,
      )}
    >
      {options.map((opt) => {
        const isActive = opt.value === active
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'border-gold bg-gold/15 text-ink'
                : 'border-charcoal-200 text-charcoal-500 hover:border-gold/50 hover:text-ink',
            )}
          >
            {opt.label}
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'ml-1.5 text-xs',
                  isActive ? 'text-gold-dark' : 'text-charcoal-300',
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
