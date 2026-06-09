import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Pencil, Trash2, Images } from 'lucide-react'
import { useGallery, useGalleryMutations } from '@/hooks/useGallery'
import {
  gallerySchema,
  type GalleryFormValues,
  type GalleryFormInput,
} from '@/utils/validation'
import type { GalleryItem } from '@/types/models'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Badge } from '@/components/ui/Badge'

export default function GalleryAdmin() {
  const { data, isLoading, error } = useGallery(false)
  const { create, update, remove } = useGalleryMutations()
  const { toast } = useToast()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<GalleryItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<GalleryFormInput, unknown, GalleryFormValues>({
    resolver: zodResolver(gallerySchema),
    defaultValues: { is_active: true, sort_order: 0 },
  })

  const openCreate = () => {
    setEditing(null)
    reset({
      title: '',
      image_url: '',
      category: '',
      is_active: true,
      sort_order: 0,
    })
    setOpen(true)
  }

  const openEdit = (g: GalleryItem) => {
    setEditing(g)
    reset({
      title: g.title ?? '',
      image_url: g.image_url,
      category: g.category ?? '',
      is_active: g.is_active,
      sort_order: g.sort_order,
    })
    setOpen(true)
  }

  const onSubmit = (values: GalleryFormValues) => {
    const payload = {
      ...values,
      title: values.title || null,
      category: values.category || null,
    }
    const onSuccess = () => {
      toast(editing ? 'Image updated' : 'Image added')
      setOpen(false)
    }
    const onError = (e: Error) => toast(e.message, 'error')

    if (editing) update.mutate({ id: editing.id, payload }, { onSuccess, onError })
    else create.mutate(payload, { onSuccess, onError })
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Image deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Gallery" noIndex />
      <PageHeader
        title="Gallery"
        description="Showcase images displayed on the About page."
        action={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> Add Image
          </Button>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={!data || data.length === 0}
        emptyIcon={Images}
        emptyTitle="No gallery images"
        emptyDescription="Upload images to display in your public gallery."
        emptyAction={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> Add Image
          </Button>
        }
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {data?.map((g) => (
            <div
              key={g.id}
              className="group relative overflow-hidden rounded-2xl border border-charcoal-100 bg-white"
            >
              <div className="aspect-square">
                <img
                  src={g.image_url}
                  alt={g.title ?? ''}
                  className="size-full object-cover"
                />
              </div>
              {!g.is_active && (
                <Badge tone="red" className="absolute left-2 top-2">
                  Hidden
                </Badge>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-ink/80 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="truncate text-xs text-ivory">
                  {g.title || g.category || 'Untitled'}
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(g)}
                    className="rounded-lg bg-white/90 p-1.5 text-ink"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(g)}
                    className="rounded-lg bg-red-500 p-1.5 text-white"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataState>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit Image' : 'Add Image'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field label="Image" required error={errors.image_url?.message}>
            <Controller
              control={control}
              name="image_url"
              render={({ field }) => (
                <ImageUploader
                  bucket="gallery"
                  value={field.value}
                  onUploaded={field.onChange}
                  onCleared={() => field.onChange('')}
                />
              )}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title">
              <Input placeholder="Optional title" {...register('title')} />
            </Field>
            <Field label="Category">
              <Input placeholder="e.g. Showroom" {...register('category')} />
            </Field>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <Field label="Sort Order">
              <Input type="number" {...register('sort_order')} />
            </Field>
            <Controller
              control={control}
              name="is_active"
              render={({ field }) => (
                <Switch
                  checked={!!field.value}
                  onChange={field.onChange}
                  label="Active"
                />
              )}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              loading={create.isPending || update.isPending}
            >
              {editing ? 'Save Changes' : 'Add Image'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete image?"
        message="This image will be removed from the gallery."
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
