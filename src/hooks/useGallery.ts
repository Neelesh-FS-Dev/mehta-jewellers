import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/gallery'
import type { GalleryInsert } from '@/types/models'

export function useGallery(activeOnly = true) {
  return useQuery({
    queryKey: [...queryKeys.gallery.all, activeOnly],
    queryFn: () => api.getGallery(activeOnly),
  })
}

export function useGalleryMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.gallery.all })

  const create = useMutation({
    mutationFn: (payload: GalleryInsert) => api.createGalleryItem(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<GalleryInsert>
    }) => api.updateGalleryItem(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteGalleryItem(id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
