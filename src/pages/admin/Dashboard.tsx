import {
  Gem,
  FolderOpen,
  Tag,
  Images,
  Star,
  MessageSquare,
  CalendarCheck,
  Plus,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDashboardStats } from '@/hooks/useDashboardStats'
import { useAuth } from '@/hooks/useAuth'
import { SEO } from '@/components/common/SEO'
import { PageHeader } from '@/components/admin/PageHeader'
import { StatCard } from '@/components/admin/StatCard'
import { Skeleton } from '@/components/ui/Spinner'
import { Button } from '@/components/ui/Button'

export default function Dashboard() {
  const { data: stats, isLoading } = useDashboardStats()
  const { user } = useAuth()

  return (
    <>
      <SEO title="Dashboard" noIndex />
      <PageHeader
        title={`Welcome back`}
        description={user?.email ?? 'Manage your showroom content and leads.'}
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Lead stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="New Inquiries"
              value={stats?.newInquiries ?? 0}
              icon={MessageSquare}
              to="/admin/inquiries"
              highlight={(stats?.newInquiries ?? 0) > 0}
              hint={`${stats?.totalInquiries ?? 0} total`}
            />
            <StatCard
              label="Pending Appointments"
              value={stats?.pendingAppointments ?? 0}
              icon={CalendarCheck}
              to="/admin/appointments"
              highlight={(stats?.pendingAppointments ?? 0) > 0}
              hint={`${stats?.totalAppointments ?? 0} total`}
            />
            <StatCard
              label="Products"
              value={stats?.products ?? 0}
              icon={Gem}
              to="/admin/products"
            />
            <StatCard
              label="Collections"
              value={stats?.collections ?? 0}
              icon={FolderOpen}
              to="/admin/collections"
            />
            <StatCard
              label="Categories"
              value={stats?.categories ?? 0}
              icon={Tag}
              to="/admin/categories"
            />
            <StatCard
              label="Gallery Images"
              value={stats?.gallery ?? 0}
              icon={Images}
              to="/admin/gallery"
            />
            <StatCard
              label="Testimonials"
              value={stats?.testimonials ?? 0}
              icon={Star}
              to="/admin/testimonials"
            />
          </div>

          {/* Quick actions */}
          <div className="mt-8 rounded-2xl border border-charcoal-100 bg-white p-6">
            <h2 className="font-serif text-xl text-ink">Quick Actions</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/admin/products">
                <Button variant="gold" size="sm">
                  <Plus className="size-4" /> Add Product
                </Button>
              </Link>
              <Link to="/admin/collections">
                <Button variant="outline" size="sm">
                  <Plus className="size-4" /> Add Collection
                </Button>
              </Link>
              <Link to="/admin/categories">
                <Button variant="outline" size="sm">
                  <Plus className="size-4" /> Add Category
                </Button>
              </Link>
              <Link to="/admin/gold-rates">
                <Button variant="outline" size="sm">
                  <Plus className="size-4" /> Update Gold Rate
                </Button>
              </Link>
              <Link to="/admin/inquiries">
                <Button variant="ghost" size="sm">
                  View Inquiries <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  )
}
