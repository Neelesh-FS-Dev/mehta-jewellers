import { z } from 'zod'

const phoneRegex = /^[+]?[\d\s-]{7,15}$/

/** Public contact / product inquiry form. */
export const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(phoneRegex, 'Enter a valid phone number'),
  email: z
    .string()
    .email('Enter a valid email')
    .optional()
    .or(z.literal('')),
  subject: z.string().optional().or(z.literal('')),
  message: z
    .string()
    .min(5, 'Please add a short message')
    .max(1000, 'Message is too long'),
})
export type InquiryFormValues = z.infer<typeof inquirySchema>

/** Appointment booking form. */
export const appointmentSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(phoneRegex, 'Enter a valid phone number'),
  email: z.string().email('Enter a valid email').optional().or(z.literal('')),
  preferred_date: z.string().min(1, 'Pick a preferred date'),
  preferred_time: z.string().min(1, 'Pick a preferred time'),
  message: z.string().max(1000).optional().or(z.literal('')),
})
export type AppointmentFormValues = z.infer<typeof appointmentSchema>

/** Admin login. */
export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
export type LoginFormValues = z.infer<typeof loginSchema>

/** Admin: product form. */
export const productSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  slug: z.string().min(2, 'Slug is required'),
  collection_id: z.string().optional().or(z.literal('')),
  category_id: z.string().optional().or(z.literal('')),
  description: z.string().optional().or(z.literal('')),
  material: z.string().optional().or(z.literal('')),
  purity: z.string().optional().or(z.literal('')),
  weight_grams: z.coerce.number().min(0).optional().or(z.nan()),
  gender: z.string().optional().or(z.literal('')),
  price_label: z.string().optional().or(z.literal('')),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.coerce.number().int().min(0).optional(),
  meta_title: z.string().optional().or(z.literal('')),
  meta_description: z.string().optional().or(z.literal('')),
})
export type ProductFormValues = z.output<typeof productSchema>
export type ProductFormInput = z.input<typeof productSchema>

/** Admin: collection form. */
export const collectionSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  slug: z.string().min(2, 'Slug is required'),
  description: z.string().optional().or(z.literal('')),
  image_url: z.string().optional().or(z.literal('')),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.coerce.number().int().min(0).optional(),
})
export type CollectionFormValues = z.output<typeof collectionSchema>
export type CollectionFormInput = z.input<typeof collectionSchema>

/** Admin: category form (shares the collection shape). */
export const categorySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  slug: z.string().min(2, 'Slug is required'),
  description: z.string().optional().or(z.literal('')),
  image_url: z.string().optional().or(z.literal('')),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
  sort_order: z.coerce.number().int().min(0).optional(),
})
export type CategoryFormValues = z.output<typeof categorySchema>
export type CategoryFormInput = z.input<typeof categorySchema>

/** Admin: gallery form. */
export const gallerySchema = z.object({
  title: z.string().optional().or(z.literal('')),
  image_url: z.string().min(1, 'An image is required'),
  category: z.string().optional().or(z.literal('')),
  is_active: z.boolean().optional(),
  sort_order: z.coerce.number().int().min(0).optional(),
})
export type GalleryFormValues = z.output<typeof gallerySchema>
export type GalleryFormInput = z.input<typeof gallerySchema>

/** Admin: testimonial form. */
export const testimonialSchema = z.object({
  customer_name: z.string().min(2, 'Name is required'),
  location: z.string().optional().or(z.literal('')),
  rating: z.coerce.number().int().min(1).max(5),
  message: z.string().min(5, 'Message is required'),
  avatar_url: z.string().optional().or(z.literal('')),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
})
export type TestimonialFormValues = z.output<typeof testimonialSchema>
export type TestimonialFormInput = z.input<typeof testimonialSchema>

/** Admin: gold rate form. */
export const goldRateSchema = z.object({
  metal: z.enum(['gold', 'silver']),
  purity: z.string().min(1, 'Purity is required'),
  rate_per_gram: z.coerce.number().min(0, 'Rate must be positive'),
  currency: z.string().min(1).default('INR'),
  effective_date: z.string().min(1, 'Date is required'),
  is_active: z.boolean().optional(),
})
export type GoldRateFormValues = z.output<typeof goldRateSchema>
export type GoldRateFormInput = z.input<typeof goldRateSchema>
