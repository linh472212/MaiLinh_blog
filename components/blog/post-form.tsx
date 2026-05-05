'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Post } from '@/types/database'

export function PostForm({ post }: { post?: Post }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: post?.title || '',
    content: post?.content || '',
    status: post?.status || 'draft'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const slug = formData.title.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w ]+/g, '').replace(/ +/g, '-')

    const { data: { user } } = await supabase.auth.getUser()

    const postData = {
      ...formData,
      slug,
      author_id: user?.id,
      updated_at: new Date().toISOString()
    }

    let error
    if (post) {
      const { error: err } = await supabase.from('posts').update(postData).eq('id', post.id)
      error = err
    } else {
      const { error: err } = await supabase.from('posts').insert([postData])
      error = err
    }

    if (error) {
      alert(error.message)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded-lg text-black">
      <div>
        <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Nội dung</label>
        <textarea
          rows={10}
          required
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-white"
        >
          <option value="draft">Bản nháp</option>
          <option value="published">Xuất bản</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Đang lưu...' : post ? 'Cập nhật bài viết' : 'Đăng bài viết'}
      </button>
    </form>
  )
}