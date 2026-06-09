import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Pencil, Trash2, Coins } from 'lucide-react'
import {
  useGoldRatesAdmin,
  useGoldRateMutations,
} from '@/hooks/useGoldRates'
import {
  goldRateSchema,
  type GoldRateFormValues,
  type GoldRateFormInput,
} from '@/utils/validation'
import type { GoldRate } from '@/types/models'
import { formatCurrency, formatDate } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Field, Input, Select } from '@/components/ui/Input'
import { Switch } from '@/components/ui/Switch'
import { Badge } from '@/components/ui/Badge'

export default function GoldRatesAdmin() {
  const { data, isLoading, error } = useGoldRatesAdmin()
  const { create, update, remove } = useGoldRateMutations()
  const { toast } = useToast()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<GoldRate | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<GoldRate | null>(null)

  const today = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<GoldRateFormInput, unknown, GoldRateFormValues>({
    resolver: zodResolver(goldRateSchema),
    defaultValues: {
      metal: 'gold',
      currency: 'INR',
      is_active: true,
      effective_date: today,
    },
  })

  const openCreate = () => {
    setEditing(null)
    reset({
      metal: 'gold',
      purity: '22K',
      rate_per_gram: 0,
      currency: 'INR',
      effective_date: today,
      is_active: true,
    })
    setOpen(true)
  }

  const openEdit = (r: GoldRate) => {
    setEditing(r)
    reset({
      metal: r.metal,
      purity: r.purity,
      rate_per_gram: r.rate_per_gram,
      currency: r.currency,
      effective_date: r.effective_date,
      is_active: r.is_active,
    })
    setOpen(true)
  }

  const onSubmit = (values: GoldRateFormValues) => {
    const onSuccess = () => {
      toast(editing ? 'Rate updated' : 'Rate added')
      setOpen(false)
    }
    const onError = (e: Error) => toast(e.message, 'error')
    if (editing)
      update.mutate({ id: editing.id, payload: values }, { onSuccess, onError })
    else create.mutate(values, { onSuccess, onError })
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Rate deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Gold Rates" noIndex />
      <PageHeader
        title="Gold & Silver Rates"
        description="Update the rates shown in the ticker and homepage banner."
        action={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Rate
          </Button>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={!data || data.length === 0}
        emptyIcon={Coins}
        emptyTitle="No rates yet"
        emptyDescription="Add today's gold and silver rates."
        emptyAction={
          <Button variant="gold" onClick={openCreate}>
            <Plus className="size-4" /> New Rate
          </Button>
        }
      >
        <div className="overflow-hidden rounded-2xl border border-charcoal-100 bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-charcoal-100 bg-charcoal-50 text-left text-xs uppercase tracking-wider text-charcoal-400">
              <tr>
                <th className="px-4 py-3 font-medium">Metal</th>
                <th className="px-4 py-3 font-medium">Purity</th>
                <th className="px-4 py-3 font-medium">Rate / gram</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">
                  Effective
                </th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-50">
              {data?.map((r) => (
                <tr key={r.id} className="hover:bg-charcoal-50/50">
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-2 font-medium capitalize text-ink">
                      <Coins className="size-4 text-gold" />
                      {r.metal}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-charcoal-600">{r.purity}</td>
                  <td className="px-4 py-3 font-medium text-gold-dark">
                    {formatCurrency(r.rate_per_gram, r.currency)}
                  </td>
                  <td className="hidden px-4 py-3 text-charcoal-500 sm:table-cell">
                    {formatDate(r.effective_date)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={r.is_active ? 'green' : 'neutral'}>
                      {r.is_active ? 'Active' : 'Archived'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(r)}
                        className="rounded-lg p-2 text-charcoal-500 hover:bg-charcoal-100 hover:text-ink"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(r)}
                        className="rounded-lg p-2 text-charcoal-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Edit Rate' : 'New Rate'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Metal" required error={errors.metal?.message}>
              <Select {...register('metal')}>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
              </Select>
            </Field>
            <Field label="Purity" required error={errors.purity?.message}>
              <Input placeholder="22K / 24K / Silver" {...register('purity')} />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Rate per gram"
              required
              error={errors.rate_per_gram?.message}
            >
              <Input
                type="number"
                step="0.01"
                placeholder="6740.00"
                {...register('rate_per_gram')}
              />
            </Field>
            <Field label="Currency">
              <Input {...register('currency')} />
            </Field>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <Field
              label="Effective Date"
              required
              error={errors.effective_date?.message}
            >
              <Input type="date" {...register('effective_date')} />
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
              {editing ? 'Save Changes' : 'Add Rate'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete rate?"
        message={`The ${deleteTarget?.metal} ${deleteTarget?.purity} rate will be removed.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
