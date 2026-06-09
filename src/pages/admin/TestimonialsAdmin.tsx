import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Pencil, Trash2, Star } from 'lucide-react'
import {
  useTestimonialsAdmin,
  useTestimonialMutations,
} from '@/hooks/useTestimonials'
import {
  testimonialSchema,
  type TestimonialFormValues,
  type TestimonialFormInput,
} from '@/utils/validation'
import type { Testimonial } from '@/types/models'
import { initials } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea, Select } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Badge } from '@/components/ui/Badge'

export default function TestimonialsAdmin() {
  const { data, isLoading, error } = useTestimonialsAdmin()
  const { create, update, remove } = useTestimonialMutations()
  const { toast } = useToast()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Testimonial | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<TestimonialFormInput, unknown, TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { rating: 5, is_active: true, is_featured: true },
  })

  const openCreate = () => {
    setEditing(null)
    reset({
      customer_name: '',
      location: '',
      rating: 5,
      message: '',
      avatar_url: '',
      is_active: true,
      is_featured: true,
    })
    setOpen(true)
  }

  const openEdit = (t: Testimonial) => {
    setEditing(t)
    reset({
      customer_name: t.customer_name,
      location: t.location ?? '',
      rating: t.rating,
      message: t.message,
      avatar_url: t.avatar_url ?? '',
      is_active: t.is_active,
      is_featured: t.is_featured,
    })
    setOpen(true)
  }

  const onSubmit = (values: TestimonialFormValues) => {
    const payload = {
      ...values,
      location: values.location || null,
      avatar_url: values.avatar_url || null,
    }
    const onSuccess = () => {
      toast(editing ? 'Testimonial updated' : 'Testimonial added')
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
        toast('Testimonial deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Testimonials" noIndex />
      <PageHeader
        title="Testimonials"
        description="Customer reviews shown on the homepage."
        action={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> Add Testimonial
          </Button>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={!data || data.length === 0}
        emptyIcon={Star}
        emptyTitle="No testimonials yet"
        emptyDescription="Add reviews from happy customers."
        emptyAction={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> Add Testimonial
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-charcoal-100 bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {t.avatar_url ? (
                    <img
                      src={t.avatar_url}
                      alt={t.customer_name}
                      className="size-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex size-10 items-center justify-center rounded-full bg-gold/15 text-sm font-medium text-gold-dark">
                      {initials(t.customer_name)}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-ink">{t.customer_name}</p>
                    {t.location && (
                      <p className="text-xs text-charcoal-400">{t.location}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(t)}
                    className="rounded-lg p-1.5 text-charcoal-500 hover:bg-charcoal-100"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(t)}
                    className="rounded-lg p-1.5 text-charcoal-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-2 line-clamp-4 text-sm text-charcoal-500">
                "{t.message}"
              </p>
              <div className="mt-3 flex gap-1.5">
                {t.is_featured && <Badge tone="gold">Featured</Badge>}
                {!t.is_active && <Badge tone="red">Hidden</Badge>}
              </div>
            </div>
          ))}
        </div>
      </DataState>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit Testimonial' : 'Add Testimonial'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Customer Name"
              required
              error={errors.customer_name?.message}
            >
              <Input placeholder="Full name" {...register('customer_name')} />
            </Field>
            <Field label="Location">
              <Input placeholder="City" {...register('location')} />
            </Field>
          </div>
          <Field label="Rating" error={errors.rating?.message}>
            <Select {...register('rating')}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Star{r > 1 ? 's' : ''}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Message" required error={errors.message?.message}>
            <Textarea
              placeholder="What did they say?"
              {...register('message')}
            />
          </Field>
          <Field label="Avatar (optional)">
            <Controller
              control={control}
              name="avatar_url"
              render={({ field }) => (
                <ImageUploader
                  bucket="testimonials"
                  value={field.value}
                  onUploaded={field.onChange}
                  onCleared={() => field.onChange('')}
                  label="Upload avatar"
                />
              )}
            />
          </Field>
          <div className="flex gap-6">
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
              {editing ? 'Save Changes' : 'Add Testimonial'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete testimonial?"
        message={`The review from "${deleteTarget?.customer_name}" will be removed.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
