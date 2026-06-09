import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/testimonials'
import type { TestimonialInsert } from '@/types/models'

export function useFeaturedTestimonials() {
  return useQuery({
    queryKey: queryKeys.testimonials.featured,
    queryFn: api.getFeaturedTestimonials,
  })
}

export function useTestimonialsAdmin() {
  return useQuery({
    queryKey: [...queryKeys.testimonials.all, 'admin'],
    queryFn: () => api.getTestimonials(false),
  })
}

export function useTestimonialMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.testimonials.all })

  const create = useMutation({
    mutationFn: (payload: TestimonialInsert) => api.createTestimonial(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<TestimonialInsert>
    }) => api.updateTestimonial(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteTestimonial(id),
    onSuccess: invalidate,
  })

  return { create, update, remove }
}
