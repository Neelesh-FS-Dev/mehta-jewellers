import { useRef, useState } from 'react'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { uploadImage, type StorageBucket } from '@/api/storage'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/utils/cn'

interface ImageUploaderProps {
  bucket: StorageBucket
  value?: string | null
  onUploaded: (url: string) => void
  onCleared?: () => void
  label?: string
  className?: string
}

/** Single-image uploader with preview that pushes files into Supabase Storage. */
export function ImageUploader({
  bucket,
  value,
  onUploaded,
  onCleared,
  label = 'Upload image',
  className,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const { toast } = useToast()

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast('Please choose an image file', 'error')
      return
    }
    setUploading(true)
    try {
      const url = await uploadImage(bucket, file)
      onUploaded(url)
      toast('Image uploaded')
    } catch (err) {
      toast(
        err instanceof Error ? err.message : 'Upload failed. Check Supabase config.',
        'error',
      )
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className={cn('space-y-2', className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void handleFile(file)
          e.target.value = ''
        }}
      />

      {value ? (
        <div className="group relative overflow-hidden rounded-xl border border-charcoal-200">
          <img
            src={value}
            alt="preview"
            className="h-44 w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink"
            >
              Replace
            </button>
            {onCleared && (
              <button
                type="button"
                onClick={onCleared}
                className="flex items-center gap-1 rounded-full bg-red-500 px-3 py-1.5 text-xs font-medium text-white"
              >
                <X className="size-3" /> Remove
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex h-44 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-charcoal-200 bg-charcoal-50 text-charcoal-400 transition-colors hover:border-gold hover:text-gold"
        >
          {uploading ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <ImagePlus className="size-6" />
          )}
          <span className="text-sm">{uploading ? 'Uploading…' : label}</span>
        </button>
      )}
    </div>
  )
}
