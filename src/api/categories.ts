import { supabase } from '@/lib/supabase'
import { deleteImageByUrl } from '@/api/storage'
import type {
  Category,
  CategoryInsert,
  CategoryWithCount,
} from '@/types/models'

export async function getCategories(activeOnly = true): Promise<Category[]> {
  let query = supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true })
  if (activeOnly) query = query.eq('is_active', true)

  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getFeaturedCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function getCategoryBySlug(
  slug: string,
): Promise<Category | null> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()
  if (error) throw error
  return data
}

/** Admin: list with product counts. */
export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*, products(count)')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return (data ?? []).map((c) => {
    const { products, ...rest } = c as Category & {
      products?: { count: number }[]
    }
    return { ...rest, product_count: products?.[0]?.count ?? 0 }
  })
}

export async function createCategory(
  payload: CategoryInsert,
): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateCategory(
  id: string,
  payload: Partial<CategoryInsert>,
): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteCategory(id: string): Promise<void> {
  // Best-effort: remove the cover image from storage before the row.
  const { data: existing } = await supabase
    .from('categories')
    .select('image_url')
    .eq('id', id)
    .maybeSingle()
  if (existing?.image_url) {
    await deleteImageByUrl('categories', existing.image_url).catch(() => {})
  }

  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) throw error
}
