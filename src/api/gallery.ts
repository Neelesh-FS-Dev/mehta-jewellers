import { supabase } from '@/lib/supabase'
import type { GalleryItem, GalleryInsert } from '@/types/models'

export async function getGallery(activeOnly = true): Promise<GalleryItem[]> {
  let query = supabase
    .from('gallery')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
  if (activeOnly) query = query.eq('is_active', true)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function createGalleryItem(
  payload: GalleryInsert,
): Promise<GalleryItem> {
  const { data, error } = await supabase
    .from('gallery')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateGalleryItem(
  id: string,
  payload: Partial<GalleryInsert>,
): Promise<GalleryItem> {
  const { data, error } = await supabase
    .from('gallery')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const { error } = await supabase.from('gallery').delete().eq('id', id)
  if (error) throw error
}
