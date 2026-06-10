/**
 * Supabase database types.
 *
 * In a real project you regenerate this with:
 *   npx supabase gen types typescript --project-id <ref> > src/types/database.ts
 *
 * This hand-authored version mirrors `supabase/schema.sql` so the app is fully
 * typed against the database even before you connect a live project.
 */

export type MetalType = 'gold' | 'silver'
export type InquiryStatus = 'new' | 'contacted' | 'closed'
export type InquirySource = 'whatsapp' | 'contact' | 'product'
export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'

export interface Database {
  public: {
    Tables: {
      collections: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          image_url: string | null
          is_featured: boolean
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          image_url?: string | null
          is_featured?: boolean
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['collections']['Insert']>
        Relationships: []
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          image_url: string | null
          is_featured: boolean
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          image_url?: string | null
          is_featured?: boolean
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['categories']['Insert']>
        Relationships: []
      }
      products: {
        Row: {
          id: string
          name: string
          slug: string
          collection_id: string | null
          category_id: string | null
          description: string | null
          material: string | null
          purity: string | null
          weight_grams: number | null
          gender: string | null
          price_label: string | null
          is_featured: boolean
          is_active: boolean
          sort_order: number
          meta_title: string | null
          meta_description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          collection_id?: string | null
          category_id?: string | null
          description?: string | null
          material?: string | null
          purity?: string | null
          weight_grams?: number | null
          gender?: string | null
          price_label?: string | null
          is_featured?: boolean
          is_active?: boolean
          sort_order?: number
          meta_title?: string | null
          meta_description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['products']['Insert']>
        Relationships: []
      }
      product_images: {
        Row: {
          id: string
          product_id: string
          image_url: string
          alt: string | null
          is_primary: boolean
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          image_url: string
          alt?: string | null
          is_primary?: boolean
          sort_order?: number
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['product_images']['Insert']>
        Relationships: []
      }
      gallery: {
        Row: {
          id: string
          title: string | null
          image_url: string
          category: string | null
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title?: string | null
          image_url: string
          category?: string | null
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['gallery']['Insert']>
        Relationships: []
      }
      testimonials: {
        Row: {
          id: string
          customer_name: string
          location: string | null
          rating: number
          message: string
          avatar_url: string | null
          is_featured: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          location?: string | null
          rating?: number
          message: string
          avatar_url?: string | null
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>
        Relationships: []
      }
      gold_rates: {
        Row: {
          id: string
          metal: MetalType
          purity: string
          rate_per_gram: number
          currency: string
          effective_date: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          metal: MetalType
          purity: string
          rate_per_gram: number
          currency?: string
          effective_date?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['gold_rates']['Insert']>
        Relationships: []
      }
      inquiries: {
        Row: {
          id: string
          name: string
          phone: string
          email: string | null
          product_id: string | null
          subject: string | null
          message: string | null
          source: InquirySource
          status: InquiryStatus
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          phone: string
          email?: string | null
          product_id?: string | null
          subject?: string | null
          message?: string | null
          source?: InquirySource
          status?: InquiryStatus
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['inquiries']['Insert']>
        Relationships: []
      }
      appointments: {
        Row: {
          id: string
          name: string
          phone: string
          email: string | null
          preferred_date: string
          preferred_time: string
          message: string | null
          status: AppointmentStatus
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          phone: string
          email?: string | null
          preferred_date: string
          preferred_time: string
          message?: string | null
          status?: AppointmentStatus
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['appointments']['Insert']>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      metal_type: MetalType
      inquiry_status: InquiryStatus
      inquiry_source: InquirySource
      appointment_status: AppointmentStatus
    }
  }
}
