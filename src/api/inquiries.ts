import { supabase } from '@/lib/supabase'
import type { Inquiry, InquiryInsert, InquiryStatus } from '@/types/models'

export async function createInquiry(payload: InquiryInsert): Promise<void> {
  const { error } = await supabase.from('inquiries').insert(payload)
  if (error) throw error
}

export async function getInquiries(): Promise<Inquiry[]> {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
): Promise<void> {
  const { error } = await supabase
    .from('inquiries')
    .update({ status })
    .eq('id', id)
  if (error) throw error
}

export async function deleteInquiry(id: string): Promise<void> {
  const { error } = await supabase.from('inquiries').delete().eq('id', id)
  if (error) throw error
}
