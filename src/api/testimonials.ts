import { supabase } from '@/lib/supabase'
import { deleteImageByUrl } from '@/api/storage'
import type { Testimonial, TestimonialInsert } from '@/types/models'

export async function getTestimonials(
  activeOnly = true,
): Promise<Testimonial[]> {
  let query = supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })
  if (activeOnly) query = query.eq('is_active', true)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createTestimonial(
  payload: TestimonialInsert,
): Promise<Testimonial> {
  const { data, error } = await supabase
    .from('testimonials')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateTestimonial(
  id: string,
  payload: Partial<TestimonialInsert>,
): Promise<Testimonial> {
  const { data, error } = await supabase
    .from('testimonials')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteTestimonial(id: string): Promise<void> {
  const { data: existing } = await supabase
    .from('testimonials')
    .select('avatar_url')
    .eq('id', id)
    .maybeSingle()
  if (existing?.avatar_url) {
    await deleteImageByUrl('testimonials', existing.avatar_url).catch(() => {})
  }

  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw error
}
