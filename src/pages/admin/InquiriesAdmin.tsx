import { useMemo, useState } from 'react'
import { Mail, Phone, Trash2, MessageSquare, Package } from 'lucide-react'
import { useInquiries, useInquiryMutations } from '@/hooks/useInquiries'
import type { Inquiry, InquiryStatus } from '@/types/models'
import { formatDateTime } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Input'
import { cn } from '@/utils/cn'

const statusTone: Record<InquiryStatus, 'blue' | 'amber' | 'green'> = {
  new: 'blue',
  contacted: 'amber',
  closed: 'green',
}

const sourceLabel: Record<string, string> = {
  whatsapp: 'WhatsApp',
  contact: 'Contact Form',
  product: 'Product Page',
}

export default function InquiriesAdmin() {
  const { data, isLoading, error } = useInquiries()
  const { setStatus, remove } = useInquiryMutations()
  const { toast } = useToast()

  const [filter, setFilter] = useState<'all' | InquiryStatus>('all')
  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null)

  const filtered = useMemo(() => {
    if (!data) return []
    return filter === 'all' ? data : data.filter((i) => i.status === filter)
  }, [data, filter])

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Inquiry deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Inquiries" noIndex />
      <PageHeader
        title="Inquiries"
        description="Leads from contact forms, product pages and WhatsApp. Updates live."
        action={
          <Select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as 'all' | InquiryStatus)
            }
            className="w-40"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </Select>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={filtered.length === 0}
        emptyIcon={MessageSquare}
        emptyTitle="No inquiries"
        emptyDescription="New inquiries from your website will appear here."
      >
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className={cn(
                'rounded-2xl border bg-white p-5 transition-colors',
                inq.status === 'new'
                  ? 'border-blue-200'
                  : 'border-charcoal-100',
              )}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium text-ink">{inq.name}</h3>
                    <Badge tone={statusTone[inq.status]}>{inq.status}</Badge>
                    <Badge tone="neutral">
                      {sourceLabel[inq.source] ?? inq.source}
                    </Badge>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-charcoal-500">
                    <a
                      href={`tel:${inq.phone}`}
                      className="inline-flex items-center gap-1.5 hover:text-gold"
                    >
                      <Phone className="size-3.5" /> {inq.phone}
                    </a>
                    {inq.email && (
                      <a
                        href={`mailto:${inq.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-gold"
                      >
                        <Mail className="size-3.5" /> {inq.email}
                      </a>
                    )}
                    {inq.product_id && (
                      <span className="inline-flex items-center gap-1.5">
                        <Package className="size-3.5" /> Product inquiry
                      </span>
                    )}
                  </div>

                  {inq.subject && (
                    <p className="mt-3 text-sm font-medium text-ink">
                      {inq.subject}
                    </p>
                  )}
                  {inq.message && (
                    <p className="mt-1 text-sm text-charcoal-500">
                      {inq.message}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-charcoal-400">
                    {formatDateTime(inq.created_at)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Select
                    value={inq.status}
                    onChange={(e) =>
                      setStatus.mutate({
                        id: inq.id,
                        status: e.target.value as InquiryStatus,
                      })
                    }
                    className="w-36"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </Select>
                  <button
                    onClick={() => setDeleteTarget(inq)}
                    className="rounded-lg p-2 text-charcoal-400 hover:bg-red-50 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataState>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete inquiry?"
        message={`The inquiry from "${deleteTarget?.name}" will be permanently removed.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
