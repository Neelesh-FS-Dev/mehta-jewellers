/**
 * App-facing domain models. These derive from the raw database Row types but
 * add convenience joins (e.g. a product with its images / collection).
 */
import type { Database } from './database'

type T = Database['public']['Tables']

export type Collection = T['collections']['Row']
export type Category = T['categories']['Row']
export type Product = T['products']['Row']
export type ProductImage = T['product_images']['Row']
export type GalleryItem = T['gallery']['Row']
export type Testimonial = T['testimonials']['Row']
export type GoldRate = T['gold_rates']['Row']
export type Inquiry = T['inquiries']['Row']
export type Appointment = T['appointments']['Row']

export type CollectionInsert = T['collections']['Insert']
export type CategoryInsert = T['categories']['Insert']
export type ProductInsert = T['products']['Insert']
export type ProductImageInsert = T['product_images']['Insert']
export type GalleryInsert = T['gallery']['Insert']
export type TestimonialInsert = T['testimonials']['Insert']
export type GoldRateInsert = T['gold_rates']['Insert']
export type InquiryInsert = T['inquiries']['Insert']
export type AppointmentInsert = T['appointments']['Insert']

/** A product joined with its images and (optionally) its collection + category. */
export interface ProductWithImages extends Product {
  product_images: ProductImage[]
  collection?: Pick<Collection, 'id' | 'name' | 'slug'> | null
  category?: Pick<Category, 'id' | 'name' | 'slug'> | null
}

/** A collection joined with a product count (for admin lists). */
export interface CollectionWithCount extends Collection {
  product_count?: number
}

/** A category joined with a product count (for admin lists). */
export interface CategoryWithCount extends Category {
  product_count?: number
}

export type {
  MetalType,
  InquiryStatus,
  InquirySource,
  AppointmentStatus,
} from './database'
