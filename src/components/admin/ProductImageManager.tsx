import { useRef, useState } from 'react'
import { ImagePlus, Loader2, Star, Trash2 } from 'lucide-react'
import type { ProductImage } from '@/types/models'
import { uploadImage } from '@/api/storage'
import { useProductMutations } from '@/hooks/useProducts'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/utils/cn'

/** Manage a product's gallery: upload, set primary, delete. */
export function ProductImageManager({
  productId,
  images,
}: {
  productId: string
  images: ProductImage[]
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const { addImage, removeImage, setPrimary } = useProductMutations()
  const { toast } = useToast()

  const sorted = [...images].sort(
    (a, b) => Number(b.is_primary) - Number(a.is_primary),
  )

  const handleFiles = async (files: FileList) => {
    setUploading(true)
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        if (!file.type.startsWith('image/')) continue
        const url = await uploadImage('products', file)
        await addImage.mutateAsync({
          product_id: productId,
          image_url: url,
          is_primary: images.length === 0 && i === 0,
          sort_order: images.length + i,
        })
      }
      toast('Images uploaded')
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Upload failed', 'error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) void handleFiles(e.target.files)
          e.target.value = ''
        }}
      />

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {sorted.map((img) => (
          <div
            key={img.id}
            className="group relative aspect-square overflow-hidden rounded-xl border border-charcoal-200"
          >
            <img
              src={img.image_url}
              alt=""
              className="size-full object-cover"
            />
            {img.is_primary && (
              <span className="absolute left-1.5 top-1.5 rounded-full bg-gold px-2 py-0.5 text-[0.6rem] font-semibold text-ink">
                Primary
              </span>
            )}
            <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100">
              {!img.is_primary && (
                <button
                  type="button"
                  title="Set as primary"
                  onClick={() =>
                    setPrimary.mutate({ productId, imageId: img.id })
                  }
                  className="rounded-full bg-white p-2 text-gold-dark"
                >
                  <Star className="size-4" />
                </button>
              )}
              <button
                type="button"
                title="Delete"
                onClick={() => removeImage.mutate(img.id)}
                className="rounded-full bg-red-500 p-2 text-white"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-charcoal-200 text-charcoal-400 transition-colors hover:border-gold hover:text-gold"
        >
          {uploading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <ImagePlus className="size-5" />
          )}
          <span className="text-[0.65rem]">Add</span>
        </button>
      </div>
      <p
        className={cn(
          'mt-2 text-xs text-charcoal-400',
          images.length === 0 && 'text-amber-600',
        )}
      >
        {images.length === 0
          ? 'Add at least one image. The first becomes the primary.'
          : 'Hover an image to set primary or delete.'}
      </p>
    </div>
  )
}
