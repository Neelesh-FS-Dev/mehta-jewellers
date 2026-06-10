import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import { supabase } from '@/lib/supabase'

export interface DashboardStats {
  products: number
  collections: number
  categories: number
  gallery: number
  testimonials: number
  newInquiries: number
  totalInquiries: number
  pendingAppointments: number
  totalAppointments: number
}

async function fetchCount(
  table: string,
  filter?: { column: string; value: string },
): Promise<number> {
  let query = supabase
    .from(table)
    .select('*', { count: 'exact', head: true })
  if (filter) query = query.eq(filter.column, filter.value)
  const { count, error } = await query
  if (error) throw error
  return count ?? 0
}

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: async (): Promise<DashboardStats> => {
      const [
        products,
        collections,
        categories,
        gallery,
        testimonials,
        newInquiries,
        totalInquiries,
        pendingAppointments,
        totalAppointments,
      ] = await Promise.all([
        fetchCount('products'),
        fetchCount('collections'),
        fetchCount('categories'),
        fetchCount('gallery'),
        fetchCount('testimonials'),
        fetchCount('inquiries', { column: 'status', value: 'new' }),
        fetchCount('inquiries'),
        fetchCount('appointments', { column: 'status', value: 'pending' }),
        fetchCount('appointments'),
      ])
      return {
        products,
        collections,
        categories,
        gallery,
        testimonials,
        newInquiries,
        totalInquiries,
        pendingAppointments,
        totalAppointments,
      }
    },
  })
}
