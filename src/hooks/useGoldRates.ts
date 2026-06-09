import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/goldRates'
import type { GoldRateInsert } from '@/types/models'

export function useLatestGoldRates() {
  return useQuery({
    queryKey: queryKeys.goldRates.latest,
    queryFn: api.getLatestGoldRates,
    staleTime: 1000 * 60 * 2,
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
