import { Database } from 'lucide-react'
import { isSupabaseConfigured } from '@/lib/supabase'

/**
 * Shown when the app is running on placeholder Supabase credentials so the
 * site clearly explains why content is empty.
 */
export function ConfigNotice() {
  if (isSupabaseConfigured) return null
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900">
      <div className="container-luxe flex items-center gap-2 py-2 text-xs sm:text-sm">
        <Database className="size-4 shrink-0" />
        <p>
          <strong>Demo mode:</strong> connect Supabase by adding{' '}
          <code className="rounded bg-amber-100 px-1">VITE_SUPABASE_URL</code> and{' '}
          <code className="rounded bg-amber-100 px-1">
            VITE_SUPABASE_ANON_KEY
          </code>{' '}
          to <code className="rounded bg-amber-100 px-1">.env</code>, then run
          the SQL in <code className="rounded bg-amber-100 px-1">supabase/schema.sql</code>.
        </p>
      </div>
    </div>
  )
}
