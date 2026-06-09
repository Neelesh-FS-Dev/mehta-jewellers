import type { ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Skeleton } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/common/EmptyState'
import type { LucideIcon } from 'lucide-react'

interface DataStateProps {
  loading?: boolean
  error?: unknown
  isEmpty?: boolean
  emptyIcon?: LucideIcon
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: ReactNode
  children: ReactNode
  rows?: number
}

/** Wraps admin lists with consistent loading / error / empty handling. */
export function DataState({
  loading,
  error,
  isEmpty,
  emptyIcon,
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  emptyAction,
  children,
  rows = 5,
}: DataStateProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center text-red-700">
        <AlertTriangle className="size-8" />
        <p className="font-medium">Something went wrong</p>
        <p className="text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : 'Could not load data. Check your Supabase connection.'}
        </p>
      </div>
    )
  }

  if (isEmpty) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    )
  }

  return <>{children}</>
}
