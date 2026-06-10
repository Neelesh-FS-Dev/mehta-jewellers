import { useEffect } from 'react'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import * as api from '@/api/goldRates'
import type { GoldRateInsert } from '@/types/models'

/**
 * Subscribe to live `gold_rates` changes so every open browser refreshes the
 * moment an admin edits a rate. Realtime is the primary update path; the slow
 * poll in `useLatestGoldRates` is only a fallback for when the socket drops or
 * Realtime isn't enabled on the table.
 */
function useGoldRatesRealtime() {
  const qc = useQueryClient()

  useEffect(() => {
    if (!isSupabaseConfigured) return

    const channel = supabase
      .channel('public:gold_rates')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'gold_rates' },
        () => {
          qc.invalidateQueries({ queryKey: queryKeys.goldRates.all })
        },
      )
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [qc])
}

export function useLatestGoldRates() {
  useGoldRatesRealtime()

  return useQuery({
    queryKey: queryKeys.goldRates.latest,
    queryFn: api.getLatestGoldRates,
    // Rates are updated manually in the admin panel; Realtime pushes those
    // changes instantly. Keep a slow poll + focus refetch as a safety net in
    // case the Realtime socket drops or the table isn't enabled for Realtime.
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 60 * 5, // fallback poll every 5 min
    refetchOnWindowFocus: true,
    refetchIntervalInBackground: false,
  })
}

export function useGoldRatesAdmin() {
  return useQuery({
    queryKey: [...queryKeys.goldRates.all, 'admin'],
    queryFn: api.getAllGoldRates,
  })
}

export function useGoldRateMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.goldRates.all })

  const create = useMutation({
    mutationFn: (payload: GoldRateInsert) => api.createGoldRate(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<GoldRateInsert>
    }) => api.updateGoldRate(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteGoldRate(id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
