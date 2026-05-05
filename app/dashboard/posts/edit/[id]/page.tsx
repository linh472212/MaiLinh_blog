import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { EditPostForm } from '@/components/blog/edit-post-form'

export default async function EditPostPage(props: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const { id } = await props.params

  // Lấy dữ liệu bài viết hiện tại
  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !post) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-black">
      <h1 className="text-3xl font-bold mb-8">Chỉnh sửa bài viết</h1>
      {/* Truyền dữ liệu bài viết cũ vào Form */}
      <EditPostForm post={post} />
    </div>
  )
}