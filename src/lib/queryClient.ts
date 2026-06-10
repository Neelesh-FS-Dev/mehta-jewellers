import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})

/** Centralised query keys to keep cache invalidation consistent. */
export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: (filters?: Record<string, unknown>) =>
      ['products', 'list', filters ?? {}] as const,
    featured: ['products', 'featured'] as const,
    bySlug: (slug: string) => ['products', 'slug', slug] as const,
    byCollection: (collectionSlug: string) =>
      ['products', 'collection', collectionSlug] as const,
    byCategory: (categorySlug: string) =>
      ['products', 'category', categorySlug] as const,
  },
  collections: {
    all: ['collections'] as const,
    featured: ['collections', 'featured'] as const,
    bySlug: (slug: string) => ['collections', 'slug', slug] as const,
  },
  categories: {
    all: ['categories'] as const,
    featured: ['categories', 'featured'] as const,
    bySlug: (slug: string) => ['categories', 'slug', slug] as const,
  },
  gallery: { all: ['gallery'] as const },
  testimonials: {
    all: ['testimonials'] as const,
    featured: ['testimonials', 'featured'] as const,
  },
  goldRates: {
    all: ['gold_rates'] as const,
    latest: ['gold_rates', 'latest'] as const,
  },
  inquiries: { all: ['inquiries'] as const },
  appointments: { all: ['appointments'] as const },
  dashboard: { stats: ['dashboard', 'stats'] as const },
} as const
