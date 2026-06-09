import { supabase } from '@/lib/supabase'
import { deleteImageByUrl } from '@/api/storage'
import type {
  Collection,
  CollectionInsert,
  CollectionWithCount,
} from '@/types/models'

export async function getCollections(activeOnly = true): Promise<Collection[]> {
  let query = supabase
    .from('collections')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
  if (activeOnly) query = query.eq('is_active', true)

  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getFeaturedCollections(): Promise<Collection[]> {
  const { data, error } = await supabase
    .from('collections')
    .select('*')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function getCollectionBySlug(
  slug: string,
): Promise<Collection | null> {
  const { data, error } = await supabase
    .from('collections')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()
  if (error) throw error
  return data
}

/** Admin: list with product counts. */
export async function getCollectionsWithCounts(): Promise<
  CollectionWithCount[]
> {
  const { data, error } = await supabase
    .from('collections')
    .select('*, products(count)')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return (data ?? []).map((c) => {
    const { products, ...rest } = c as Collection & {
      products?: { count: number }[]
    }
    return { ...rest, product_count: products?.[0]?.count ?? 0 }
  })
}

export async function createCollection(
  payload: CollectionInsert,
): Promise<Collection> {
  const { data, error } = await supabase
    .from('collections')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateCollection(
  id: string,
  payload: Partial<CollectionInsert>,
): Promise<Collection> {
  const { data, error } = await supabase
    .from('collections')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteCollection(id: string): Promise<void> {
  // Best-effort: remove the cover image from storage before the row.
  const { data: existing } = await supabase
    .from('collections')
    .select('image_url')
    .eq('id', id)
    .maybeSingle()
  if (existing?.image_url) {
    await deleteImageByUrl('collections', existing.image_url).catch(() => {})
  }

  const { error } = await supabase.from('collections').delete().eq('id', id)
  if (error) throw error
}
