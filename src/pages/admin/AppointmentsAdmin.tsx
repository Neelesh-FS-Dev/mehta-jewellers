import { useMemo, useState } from 'react'
import {
  Mail,
  Phone,
  Trash2,
  CalendarCheck,
  Calendar,
  Clock,
} from 'lucide-react'
import {
  useAppointments,
  useAppointmentMutations,
} from '@/hooks/useAppointments'
import type { Appointment, AppointmentStatus } from '@/types/models'
import { formatDate, formatDateTime } from '@/utils/format'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { DataState } from '@/components/admin/DataState'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Input'
import { cn } from '@/utils/cn'

const statusTone: Record<
  AppointmentStatus,
  'amber' | 'green' | 'red' | 'neutral'
> = {
  pending: 'amber',
  confirmed: 'green',
  cancelled: 'red',
  completed: 'neutral',
}

export default function AppointmentsAdmin() {
  const { data, isLoading, error } = useAppointments()
  const { setStatus, remove } = useAppointmentMutations()
  const { toast } = useToast()

  const [filter, setFilter] = useState<'all' | AppointmentStatus>('all')
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null)

  const filtered = useMemo(() => {
    if (!data) return []
    return filter === 'all' ? data : data.filter((a) => a.status === filter)
  }, [data, filter])

  const confirmDelete = () => {
    if (!deleteTarget) return
    remove.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast('Appointment deleted')
        setDeleteTarget(null)
      },
      onError: (e) => toast(e.message, 'error'),
    })
  }

  return (
    <>
      <SEO title="Appointments" noIndex />
      <PageHeader
        title="Appointments"
        description="Showroom visit requests. Updates live."
        action={
          <Select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as 'all' | AppointmentStatus)
            }
            className="w-44"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        }
      />

      <DataState
        loading={isLoading}
        error={error}
        isEmpty={filtered.length === 0}
        emptyIcon={CalendarCheck}
        emptyTitle="No appointments"
        emptyDescription="Booking requests from your website will appear here."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((apt) => (
            <div
              key={apt.id}
              className={cn(
                'rounded-2xl border bg-white p-5',
                apt.status === 'pending'
                  ? 'border-amber-200'
                  : 'border-charcoal-100',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium text-ink">{apt.name}</h3>
                    <Badge tone={statusTone[apt.status]}>{apt.status}</Badge>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-charcoal-500">
                    <a
                      href={`tel:${apt.phone}`}
                      className="inline-flex items-center gap-1.5 hover:text-gold"
                    >
                      <Phone className="size-3.5" /> {apt.phone}
                    </a>
                    {apt.email && (
                      <a
                        href={`mailto:${apt.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-gold"
                      >
                        <Mail className="size-3.5" /> {apt.email}
                      </a>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setDeleteTarget(apt)}
                  className="rounded-lg p-2 text-charcoal-400 hover:bg-red-50 hover:text-red-600"
                  title="Delete"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-3 rounded-xl bg-charcoal-50 p-3 text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Calendar className="size-4 text-gold" />
                  {formatDate(apt.preferred_date)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Clock className="size-4 text-gold" />
                  {apt.preferred_time}
                </span>
              </div>

              {apt.message && (
                <p className="mt-3 text-sm text-charcoal-500">{apt.message}</p>
              )}

              <div className="mt-4 flex items-center justify-between gap-2">
                <p className="text-xs text-charcoal-400">
                  Booked {formatDateTime(apt.created_at)}
                </p>
                <Select
                  value={apt.status}
                  onChange={(e) =>
                    setStatus.mutate({
                      id: apt.id,
                      status: e.target.value as AppointmentStatus,
                    })
                  }
                  className="w-40"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </Select>
              </div>
            </div>
          ))}
        </div>
      </DataState>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete appointment?"
        message={`The appointment for "${deleteTarget?.name}" will be permanently removed.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  )
}
