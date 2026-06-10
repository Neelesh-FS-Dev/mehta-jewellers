import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/categories'
import type { CategoryInsert } from '@/types/models'

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: () => api.getCategories(true),
  })
}

export function useFeaturedCategories() {
  return useQuery({
    queryKey: queryKeys.categories.featured,
    queryFn: api.getFeaturedCategories,
  })
}

export function useCategoryBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.categories.bySlug(slug),
    queryFn: () => api.getCategoryBySlug(slug),
    enabled: Boolean(slug),
  })
}

// ── Admin ───────────────────────────────────────────────────────────────────
export function useCategoriesAdmin() {
  return useQuery({
    queryKey: [...queryKeys.categories.all, 'admin'],
    queryFn: api.getCategoriesWithCounts,
  })
}

export function useCategoryMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.categories.all })

  const create = useMutation({
    mutationFn: (payload: CategoryInsert) => api.createCategory(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<CategoryInsert>
    }) => api.updateCategory(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteCategory(id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
