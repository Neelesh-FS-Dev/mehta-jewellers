import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react'
import {
  useCollectionsAdmin,
  useCollectionMutations,
} from '@/hooks/useCollections'
import {
  collectionSchema,
  type CollectionFormValues,
  type CollectionFormInput,
} from '@/utils/validation'
import type { CollectionWithCount } from '@/types/models'
import { slugify } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Badge } from '@/components/ui/Badge'

export default function CollectionsAdmin() {
  const { data, isLoading, error } = useCollectionsAdmin()
  const { create, update, remove } = useCollectionMutations()
  const { toast } = useToast()

  const [editing, setEditing] = useState<CollectionWithCount | null>(null)
  const [open, setOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<CollectionWithCount | null>(
    null,
  )

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<CollectionFormInput, unknown, CollectionFormValues>({
    resolver: zodResolver(collectionSchema),
    defaultValues: { is_active: true, is_featured: false, sort_order: 0 },
  })

  const openCreate = () => {
    setEditing(null)
    reset({
      name: '',
      slug: '',
      description: '',
      image_url: '',
      is_active: true,
      is_featured: false,
      sort_order: 0,
    })
    setOpen(true)
  }

  const openEdit = (c: CollectionWithCount) => {
    setEditing(c)
    reset({
      name: c.name,
      slug: c.slug,
      description: c.description ?? '',
      image_url: c.image_url ?? '',
      is_active: c.is_active,
      is_featured: c.is_featured,
      sort_order: c.sort_order,
    })
    setOpen(true)
  }

  const onSubmit = (values: CollectionFormValues) => {
    const payload = {
      ...values,
      description: values.description || null,
      image_url: values.image_url || null,
    }
    if (editing) {
      update.mutate(
        { id: editing.id, payload },
        {
          onSuccess: () => {
            toast('Collection updated')
            setOpen(false)
          },
          onError: (e) => toast(e.message, 'error'),
        },
      )
    } else {
      create.mutate(payload, {
        onSuccess: () => {
          toast('Collection created')
          setOpen(false)
        },
        onError: (e) => toast(e.message, 'error'),
      })
    }
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Collection deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Collections" noIndex />
      <PageHeader
        title="Collections"
        description="Organise products into curated groups."
        action={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Collection
          </Button>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={!data || data.length === 0}
        emptyIcon={FolderOpen}
        emptyTitle="No collections yet"
        emptyDescription="Create your first collection to start organising products."
        emptyAction={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Collection
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((c) => (
            <div
              key={c.id}
              className="overflow-hidden rounded-2xl border border-charcoal-100 bg-white"
            >
              <div className="relative aspect-[5/3] bg-cream">
                {c.image_url ? (
                  <img
                    src={c.image_url}
                    alt={c.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center text-gold/30">
                    <FolderOpen className="size-10" />
                  </div>
                )}
                <div className="absolute right-2 top-2 flex gap-1.5">
                  {c.is_featured && <Badge tone="gold">Featured</Badge>}
                  {!c.is_active && <Badge tone="red">Hidden</Badge>}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-lg text-ink">
                      {c.name}
                    </h3>
                    <p className="text-xs text-charcoal-400">
                      /{c.slug} · {c.product_count ?? 0} products
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEdit(c)}
                  >
                    <Pencil className="size-4" /> Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => setDeleteTarget(c)}
                  >
                    <Trash2 className="size-4" /> Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataState>

      {/* Form modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit Collection' : 'New Collection'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field label="Name" required error={errors.name?.message}>
            <Input
              placeholder="e.g. Bridal"
              {...register('name', {
                onChange: (e) => {
                  if (!editing) setValue('slug', slugify(e.target.value))
                },
              })}
            />
          </Field>
          <Field label="Slug" required error={errors.slug?.message}>
            <Input placeholder="bridal" {...register('slug')} />
          </Field>
          <Field label="Description" error={errors.description?.message}>
            <Textarea
              placeholder="Short description…"
              {...register('description')}
            />
          </Field>
          <Field label="Cover Image">
            <Controller
              control={control}
              name="image_url"
              render={({ field }) => (
                <ImageUploader
                  bucket="collections"
                  value={field.value}
                  onUploaded={field.onChange}
                  onCleared={() => field.onChange('')}
                />
              )}
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Sort Order" error={errors.sort_order?.message}>
              <Input type="number" {...register('sort_order')} />
            </Field>
            <div className="flex flex-col justify-end gap-3 pb-1">
              <Controller
                control={control}
                name="is_featured"
                render={({ field }) => (
                  <Switch
                    checked={!!field.value}
                    onChange={field.onChange}
                    label="Featured"
                  />
                )}
              />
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
              {editing ? 'Save Changes' : 'Create Collection'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete collection?"
        message={`"${deleteTarget?.name}" will be permanently removed. Products in it will be unlinked.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
