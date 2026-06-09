import { useEffect } from 'react'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import { supabase } from '@/lib/supabase'
import * as api from '@/api/appointments'
import type { AppointmentInsert, AppointmentStatus } from '@/types/models'

/** Public: book an appointment. */
export function useCreateAppointment() {
  return useMutation({
    mutationFn: (payload: AppointmentInsert) => api.createAppointment(payload),
  })
}

/** Admin: list appointments with realtime updates. */
export function useAppointments() {
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: queryKeys.appointments.all,
    queryFn: api.getAppointments,
  })

  useEffect(() => {
    const channel = supabase
      .channel('appointments-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'appointments' },
        () => qc.invalidateQueries({ queryKey: queryKeys.appointments.all }),
      )
      .subscribe()
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [qc])

  return query
}

export function useAppointmentMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.appointments.all })

  const setStatus = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string
      status: AppointmentStatus
    }) => api.updateAppointmentStatus(id, status),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteAppointment(id),
    onSuccess: invalidate,
  })

  return { setStatus, remove }
}
