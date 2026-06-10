import { useMemo, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Pencil, Trash2, Gem, Search } from 'lucide-react'
import {
  useProductsAdmin,
  useProductMutations,
} from '@/hooks/useProducts'
import { useCollections } from '@/hooks/useCollections'
import { useCategories } from '@/hooks/useCategories'
import {
  productSchema,
  type ProductFormValues,
  type ProductFormInput,
} from '@/utils/validation'
import type { ProductWithImages } from '@/types/models'
import { slugify } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { ProductImageManager } from '@/components/admin/ProductImageManager'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input, Textarea, Select } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Badge } from '@/components/ui/Badge'

function primaryImage(p: ProductWithImages): string | null {
  const imgs = p.product_images ?? []
  return (imgs.find((i) => i.is_primary) ?? imgs[0])?.image_url ?? null
}

export default function ProductsAdmin() {
  const { data, isLoading, error } = useProductsAdmin()
  const { data: collections } = useCollections()
  const { data: categories } = useCategories()
  const { create, update, remove } = useProductMutations()
  const { toast } = useToast()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<ProductWithImages | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ProductWithImages | null>(
    null,
  )
  const [search, setSearch] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { is_active: true, is_featured: false, sort_order: 0 },
  })

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.toLowerCase().trim()
    if (!q) return data
    return data.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.material?.toLowerCase().includes(q) ||
        p.collection?.name.toLowerCase().includes(q) ||
        p.category?.name.toLowerCase().includes(q),
    )
  }, [data, search])

  const openCreate = () => {
    setEditing(null)
    reset({
      name: '',
      slug: '',
      collection_id: '',
      category_id: '',
      description: '',
      material: '',
      purity: '',
      gender: '',
      price_label: 'Price on Request',
      is_active: true,
      is_featured: false,
      sort_order: 0,
      meta_title: '',
      meta_description: '',
    })
    setOpen(true)
  }

  const openEdit = (p: ProductWithImages) => {
    setEditing(p)
    reset({
      name: p.name,
      slug: p.slug,
      collection_id: p.collection_id ?? '',
      category_id: p.category_id ?? '',
      description: p.description ?? '',
      material: p.material ?? '',
      purity: p.purity ?? '',
      weight_grams: p.weight_grams ?? undefined,
      gender: p.gender ?? '',
      price_label: p.price_label ?? '',
      is_active: p.is_active,
      is_featured: p.is_featured,
      sort_order: p.sort_order,
      meta_title: p.meta_title ?? '',
      meta_description: p.meta_description ?? '',
    })
    setOpen(true)
  }

  const onSubmit = (values: ProductFormValues) => {
    const payload = {
      name: values.name,
      slug: values.slug,
      collection_id: values.collection_id || null,
      category_id: values.category_id || null,
      description: values.description || null,
      material: values.material || null,
      purity: values.purity || null,
      weight_grams:
        values.weight_grams && !Number.isNaN(values.weight_grams)
          ? values.weight_grams
          : null,
      gender: values.gender || null,
      price_label: values.price_label || null,
      is_active: values.is_active ?? true,
      is_featured: values.is_featured ?? false,
      sort_order: values.sort_order ?? 0,
      meta_title: values.meta_title || null,
      meta_description: values.meta_description || null,
    }

    if (editing) {
      update.mutate(
        { id: editing.id, payload },
        {
          onSuccess: () => toast('Product updated'),
          onError: (e) => toast(e.message, 'error'),
        },
      )
    } else {
      create.mutate(payload, {
        onSuccess: (created) => {
          toast('Product created. Now add images.')
          // Switch into edit mode for the new product to add images.
          setEditing({
            ...created,
            product_images: [],
            collection: null,
            category: null,
          })
        },
        onError: (e) => toast(e.message, 'error'),
      })
    }
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Product deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  // Live images for the editing product (from refreshed list).
  const editingImages =
    (editing && data?.find((p) => p.id === editing.id)?.product_images) ??
    editing?.product_images ??
    []

  return (
    <>
      <SEO title="Products" noIndex />
      <PageHeader
        title="Products"
        description="Manage your jewellery catalogue and images."
        action={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Product
          </Button>
        }
      />

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-charcoal-300" />
        <Input
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={!data || data.length === 0}
        emptyIcon={Gem}
        emptyTitle="No products yet"
        emptyDescription="Add your first piece to the catalogue."
        emptyAction={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Product
          </Button>
        }
      >
        <div className="overflow-hidden rounded-2xl border border-charcoal-100 bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-charcoal-100 bg-charcoal-50 text-left text-xs uppercase tracking-wider text-charcoal-400">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">
                  Collection
                </th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">
                  Details
                </th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-50">
              {filtered.map((p) => {
                const img = primaryImage(p)
                return (
                  <tr key={p.id} className="hover:bg-charcoal-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-11 shrink-0 overflow-hidden rounded-lg bg-cream">
                          {img ? (
                            <img
                              src={img}
                              alt=""
                              className="size-full object-cover"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-gold/40">
                              <Gem className="size-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">
                            {p.name}
                          </p>
                          <p className="text-xs text-charcoal-400">
                            {p.price_label}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-charcoal-500 sm:table-cell">
                      {p.collection?.name ?? '—'}
                    </td>
                    <td className="hidden px-4 py-3 text-charcoal-500 md:table-cell">
                      {[p.purity, p.material].filter(Boolean).join(' · ') ||
                        '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {p.is_featured && <Badge tone="gold">Featured</Badge>}
                        <Badge tone={p.is_active ? 'green' : 'red'}>
                          {p.is_active ? 'Active' : 'Hidden'}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openEdit(p)}
                          className="rounded-lg p-2 text-charcoal-500 hover:bg-charcoal-100 hover:text-ink"
                          title="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(p)}
                          className="rounded-lg p-2 text-charcoal-500 hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </DataState>

      {/* Form modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit Product' : 'New Product'}
        className="max-w-2xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" required error={errors.name?.message}>
              <Input
                placeholder="e.g. Royal Polki Necklace"
                {...register('name', {
                  onChange: (e) => {
                    if (!editing) setValue('slug', slugify(e.target.value))
                  },
                })}
              />
            </Field>
            <Field label="Slug" required error={errors.slug?.message}>
              <Input placeholder="royal-polki-necklace" {...register('slug')} />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Collection" error={errors.collection_id?.message}>
              <Select {...register('collection_id')}>
                <option value="">— No collection —</option>
                {collections?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Category" error={errors.category_id?.message}>
              <Select {...register('category_id')}>
                <option value="">— No category —</option>
                {categories?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <Field label="Description" error={errors.description?.message}>
            <Textarea
              placeholder="Describe the piece…"
              {...register('description')}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Material">
              <Input placeholder="Gold" {...register('material')} />
            </Field>
            <Field label="Purity">
              <Input placeholder="22K" {...register('purity')} />
            </Field>
            <Field label="Weight (g)">
              <Input
                type="number"
                step="0.01"
                placeholder="12.5"
                {...register('weight_grams')}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Gender">
              <Select {...register('gender')}>
                <option value="">Unisex</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Kids">Kids</option>
              </Select>
            </Field>
            <Field label="Price Label">
              <Input
                placeholder="Price on Request"
                {...register('price_label')}
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Sort Order">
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

          {/* SEO */}
          <details className="rounded-xl border border-charcoal-100 p-4">
            <summary className="cursor-pointer text-sm font-medium text-charcoal-600">
              SEO (optional)
            </summary>
            <div className="mt-4 space-y-4">
              <Field label="Meta Title">
                <Input {...register('meta_title')} />
              </Field>
              <Field label="Meta Description">
                <Textarea {...register('meta_description')} />
              </Field>
            </div>
          </details>

          {/* Images (only when product exists) */}
          {editing && (
            <div className="rounded-xl border border-charcoal-100 p-4">
              <p className="mb-3 text-sm font-medium text-charcoal-600">
                Images
              </p>
              <ProductImageManager
                productId={editing.id}
                images={editingImages}
              />
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              {editing ? 'Done' : 'Cancel'}
            </Button>
            <Button
              type="submit"
              variant="gold"
              loading={create.isPending || update.isPending}
            >
              {editing ? 'Save Changes' : 'Create & Add Images'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete product?"
        message={`"${deleteTarget?.name}" and its images will be permanently removed.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
