import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryClient'
import * as api from '@/api/products'
import type { ProductInsert, ProductImageInsert } from '@/types/models'

export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: queryKeys.products.featured,
    queryFn: () => api.getFeaturedProducts(limit),
  })
}

export function useProducts(search?: string) {
  return useQuery({
    queryKey: queryKeys.products.list({ search }),
    queryFn: () => api.getProducts({ search }),
  })
}

export function useProductsByCollection(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.byCollection(slug),
    queryFn: () => api.getProductsByCollectionSlug(slug),
    enabled: Boolean(slug),
  })
}

export function useProductsByCategory(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.byCategory(slug),
    queryFn: () => api.getProductsByCategorySlug(slug),
    enabled: Boolean(slug),
  })
}

export function useProductBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.products.bySlug(slug),
    queryFn: () => api.getProductBySlug(slug),
    enabled: Boolean(slug),
  })
}

// ── Admin ───────────────────────────────────────────────────────────────────
export function useProductsAdmin() {
  return useQuery({
    queryKey: [...queryKeys.products.all, 'admin'],
    queryFn: api.getAllProductsAdmin,
  })
}

export function useProductMutations() {
  const qc = useQueryClient()
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: queryKeys.products.all })

  const create = useMutation({
    mutationFn: (payload: ProductInsert) => api.createProduct(payload),
    onSuccess: invalidate,
  })
  const update = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<ProductInsert>
    }) => api.updateProduct(id, payload),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => api.deleteProduct(id),
    onSuccess: invalidate,
  })
  const addImage = useMutation({
    mutationFn: (payload: ProductImageInsert) => api.addProductImage(payload),
    onSuccess: invalidate,
  })
  const removeImage = useMutation({
    mutationFn: (id: string) => api.deleteProductImage(id),
    onSuccess: invalidate,
  })
  const setPrimary = useMutation({
    mutationFn: ({
      productId,
      imageId,
    }: {
      productId: string
      imageId: string
    }) => api.setPrimaryImage(productId, imageId),
    onSuccess: invalidate,
  })

  return { create, update, remove, addImage, removeImage, setPrimary }
}
