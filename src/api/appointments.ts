import { supabase } from '@/lib/supabase'
import type {
  Appointment,
  AppointmentInsert,
  AppointmentStatus,
} from '@/types/models'

export async function createAppointment(
  payload: AppointmentInsert,
): Promise<void> {
  const { error } = await supabase.from('appointments').insert(payload)
  if (error) throw error
}

export async function getAppointments(): Promise<Appointment[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('preferred_date', { ascending: true })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<void> {
  const { error } = await supabase
    .from('appointments')
    .update({ status })
    .eq('id', id)
  if (error) throw error
}

export async function deleteAppointment(id: string): Promise<void> {
  const { error } = await supabase.from('appointments').delete().eq('id', id)
  if (error) throw error
}
