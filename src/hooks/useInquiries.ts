import { useEffect } from 'react'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import { supabase } from '@/lib/supabase'
import * as api from '@/api/inquiries'
import type { InquiryInsert, InquiryStatus } from '@/types/models'

/** Public: submit an inquiry. */
export function useCreateInquiry() {
  return useMutation({
    mutationFn: (payload: InquiryInsert) => api.createInquiry(payload),
  })
}

/** Admin: list inquiries with realtime updates. */
export function useInquiries() {
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: queryKeys.inquiries.all,
    queryFn: api.getInquiries,
  })

  useEffect(() => {
    const channel = supabase
      .channel('inquiries-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'inquiries' },
        () => qc.invalidateQueries({ queryKey: queryKeys.inquiries.all }),
      )
      .subscribe()
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [qc])

  return query
}

export function useInquiryMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.inquiries.all })

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: InquiryStatus }) =>
      api.updateInquiryStatus(id, status),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteInquiry(id),
    onSuccess: invalidate,
  })

  return { setStatus, remove }
}
