import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

// Định nghĩa kiểu dữ liệu cho bài viết
interface Post {
  id: string
  title: string
  content: string
  slug: string
  created_at: string
  status: string
}

export default async function PostDetailPage(props: { params: Promise<{ slug: string }> }) {
  // 1. Khởi tạo Supabase client
  const supabase = await createClient()
  
  // 2. Chờ nhận slug từ params (Cần thiết cho Next.js 15+)
  const { slug } = await props.params

  // 3. Truy vấn dữ liệu từ bảng 'posts'
  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  // 4. Kiểm tra lỗi hoặc bài viết không tồn tại
  if (error || !post) {
    console.error("Lỗi hoặc không tìm thấy bài viết:", error?.message)
    notFound()
  }

  const typedPost = post as Post

  return (
    <article className="max-w-3xl mx-auto px-4 py-12 text-black">
      <Link 
        href="/" 
        className="text-blue-600 hover:text-blue-800 flex items-center mb-8 transition-colors"
      >
        ← Quay lại trang chủ
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
          {typedPost.title}
        </h1>
        <div className="flex items-center text-gray-500 text-sm">
          <span>Ngày đăng: {new Date(typedPost.created_at).toLocaleDateString('vi-VN')}</span>
          <span className="mx-2">•</span>
          <span className="capitalize">
            {typedPost.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
          </span>
        </div>
      </header>

      <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-wrap">
        {typedPost.content || "Bài viết này chưa có nội dung."}
      </div>

      <footer className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-gray-500 italic text-center">
          Cảm ơn bạn đã đọc bài viết của sinh viên 2212403!
        </p>
      </footer>
    </article>
  )
}