export type Post = {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  cover_image: string | null
  author_id: string
  status: 'draft' | 'published'
  created_at: string
  updated_at: string
  author?: {
    display_name: string | null
  }
}