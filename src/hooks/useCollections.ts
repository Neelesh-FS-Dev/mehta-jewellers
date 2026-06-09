import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/collections'
import type { CollectionInsert } from '@/types/models'

export function useCollections() {
  return useQuery({
    queryKey: queryKeys.collections.all,
    queryFn: () => api.getCollections(true),
  })
}

export function useFeaturedCollections() {
  return useQuery({
    queryKey: queryKeys.collections.featured,
    queryFn: api.getFeaturedCollections,
  })
}

export function useCollectionBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.collections.bySlug(slug),
    queryFn: () => api.getCollectionBySlug(slug),
    enabled: Boolean(slug),
  })
}

// ── Admin ───────────────────────────────────────────────────────────────────
export function useCollectionsAdmin() {
  return useQuery({
    queryKey: [...queryKeys.collections.all, 'admin'],
    queryFn: api.getCollectionsWithCounts,
  })
}

export function useCollectionMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.collections.all })

  const create = useMutation({
    mutationFn: (payload: CollectionInsert) => api.createCollection(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<CollectionInsert>
    }) => api.updateCollection(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteCollection(id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
