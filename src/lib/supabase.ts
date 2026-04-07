import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Project = {
  id: string
  title: string
  slug: string
  category: 'Residential' | 'Commercial' | 'Interior' | 'Landscape'
  description: string
  location: string
  area: string | null
  year: number | null
  featured: boolean
  cover_image: string | null
  images: string[]
  status: 'published' | 'draft'
  created_at: string
  updated_at: string
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string | null
  author: string
  status: 'published' | 'draft'
  created_at: string
  updated_at: string
}

export type Testimonial = {
  id: string
  client_name: string
  client_role: string | null
  content: string
  avatar: string | null
  rating: number | null
  project_id: string | null
  featured: boolean
  created_at: string
}

export type Service = {
  id: string
  title: string
  slug: string
  description: string
  icon: string | null
  image: string | null
  order: number
  created_at: string
}

export type ContactSubmission = {
  id?: string
  name: string
  email: string
  phone: string | null
  subject: string
  message: string
  status?: 'new' | 'read' | 'archived'
  created_at?: string
}
