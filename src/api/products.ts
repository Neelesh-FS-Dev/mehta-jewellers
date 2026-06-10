import { supabase } from '@/lib/supabase'
import { deleteImageByUrl } from '@/api/storage'
import type {
  Product,
  ProductInsert,
  ProductImageInsert,
  ProductWithImages,
} from '@/types/models'

interface ProductFilters {
  collectionId?: string
  collectionSlug?: string
  categoryId?: string
  featured?: boolean
  search?: string
  activeOnly?: boolean
}

const PRODUCT_SELECT =
  '*, product_images(*), collection:collections(id, name, slug), category:categories(id, name, slug)'

export async function getProducts(
  filters: ProductFilters = {},
): Promise<ProductWithImages[]> {
  const { collectionId, categoryId, featured, search, activeOnly = true } =
    filters

  let query = supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (activeOnly) query = query.eq('is_active', true)
  if (collectionId) query = query.eq('collection_id', collectionId)
  if (categoryId) query = query.eq('category_id', categoryId)
  if (featured) query = query.eq('is_featured', true)
  if (search) query = query.ilike('name', `%${search}%`)

  const { data, error } = await query
  if (error) throw error
  return (data ?? []) as ProductWithImages[]
}

export async function getFeaturedProducts(
  limit = 8,
): Promise<ProductWithImages[]> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('sort_order', { ascending: true })
    .limit(limit)
  if (error) throw error
  return (data ?? []) as ProductWithImages[]
}

export async function getProductsByCollectionSlug(
  slug: string,
): Promise<ProductWithImages[]> {
  const { data, error } = await supabase
    .from('products')
    .select(`${PRODUCT_SELECT}, collections!inner(slug)`)
    .eq('is_active', true)
    .eq('collections.slug', slug)
    .order('sort_order', { ascending: true })
  if (error) throw error
  return (data ?? []) as ProductWithImages[]
}

export async function getProductsByCategorySlug(
  slug: string,
): Promise<ProductWithImages[]> {
  const { data, error } = await supabase
    .from('products')
    .select(`${PRODUCT_SELECT}, categories!inner(slug)`)
    .eq('is_active', true)
    .eq('categories.slug', slug)
    .order('sort_order', { ascending: true })
  if (error) throw error
  return (data ?? []) as ProductWithImages[]
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductWithImages | null> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()
  if (error) throw error
  return data as ProductWithImages | null
}

/** Admin: all products incl. inactive. */
export async function getAllProductsAdmin(): Promise<ProductWithImages[]> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as ProductWithImages[]
}

export async function createProduct(payload: ProductInsert): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateProduct(
  id: string,
  payload: Partial<ProductInsert>,
): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteProduct(id: string): Promise<void> {
  // Best-effort: clean up all image files from storage before deleting the
  // product (the DB cascade will remove the product_images rows).
  const { data: images } = await supabase
    .from('product_images')
    .select('image_url')
    .eq('product_id', id)
  await Promise.all(
    (images ?? []).map((img) =>
      deleteImageByUrl('products', img.image_url).catch(() => {}),
    ),
  )

  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

// ── Product images ──────────────────────────────────────────────────────────
export async function addProductImage(
  payload: ProductImageInsert,
): Promise<void> {
  const { error } = await supabase.from('product_images').insert(payload)
  if (error) throw error
}

export async function deleteProductImage(id: string): Promise<void> {
  const { data: existing } = await supabase
    .from('product_images')
    .select('image_url')
    .eq('id', id)
    .maybeSingle()
  if (existing?.image_url) {
    await deleteImageByUrl('products', existing.image_url).catch(() => {})
  }

  const { error } = await supabase.from('product_images').delete().eq('id', id)
  if (error) throw error
}

export async function setPrimaryImage(
  productId: string,
  imageId: string,
): Promise<void> {
  const { error: clearErr } = await supabase
    .from('product_images')
    .update({ is_primary: false })
    .eq('product_id', productId)
  if (clearErr) throw clearErr

  const { error } = await supabase
    .from('product_images')
    .update({ is_primary: true })
    .eq('id', imageId)
  if (error) throw error
}
