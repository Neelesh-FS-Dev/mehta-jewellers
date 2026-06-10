import { supabase } from '@/lib/supabase'

export type StorageBucket =
  | 'products'
  | 'collections'
  | 'categories'
  | 'gallery'
  | 'testimonials'

/** Uploads a file to a Supabase Storage bucket and returns its public URL. */
export async function uploadImage(
  bucket: StorageBucket,
  file: File,
): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'jpg'
  const safeName = `${crypto.randomUUID()}.${ext}`
  const path = `${safeName}`

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error

  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

/** Removes a file from a bucket given its public URL. */
export async function deleteImageByUrl(
  bucket: StorageBucket,
  publicUrl: string,
): Promise<void> {
  const marker = `/${bucket}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return
  const path = publicUrl.slice(idx + marker.length)
  const { error } = await supabase.storage.from(bucket).remove([path])
  if (error) throw error
}
