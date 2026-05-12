import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function Home(props: {
  searchParams: Promise<{ page?: string }>
}) {
  const supabase = await createClient()
  
  // 1. Cấu hình phân trang
  const PAGE_SIZE = 3 
  const searchParams = await props.searchParams
  const currentPage = Number(searchParams.page) || 1
  const from = (currentPage - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  // 2. Truy vấn dữ liệu - Đảm bảo lấy đủ 'data', 'count', 'error'
  const { data: posts, count, error } = await supabase
    .from('posts')
    .select('*', { count: 'exact' }) 
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .range(from, to)

  // Tính toán tổng số trang dựa trên tổng số dòng (count)
  // Công thức: totalPages = ceil(count / PAGE_SIZE)
  const totalPages = count ? Math.ceil(count / PAGE_SIZE) : 0

  if (error) {
    console.error("Lỗi lấy dữ liệu:", error.message)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight pb-2">
            Chào mừng đến với Simple Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Khám phá những bài viết mới nhất, chia sẻ kiến thức và trải nghiệm thú vị.
          </p>
        </div>

        {/* Posts list */}
        {posts && posts.length > 0 ? (
          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.id} className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-purple-100/40 border border-white hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group">
                <Link href={`/posts/${post.slug}`}>
                  <h2 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors mb-2">
                    {post.title}
                  </h2>
                </Link>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <time dateTime={post.created_at}>
                    {new Date(post.created_at).toLocaleDateString('vi-VN')}
                  </time>
                </div>
                <p className="text-gray-600 line-clamp-3 mb-6 leading-relaxed">
                  {post.content || "Bài viết này chưa có nội dung..."}
                </p>
                <Link
                  href={`/posts/${post.slug}`}
                  className="inline-flex items-center font-medium text-purple-600 hover:text-indigo-600 transition-colors"
                >
                  Đọc tiếp <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-3xl border-2 border-dashed border-purple-200">
            <p className="text-xl text-gray-500">Chưa có bài viết nào được xuất bản.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-6 pt-8">
            {currentPage > 1 ? (
              <Link
                href={`/?page=${currentPage - 1}`}
                className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 hover:border-purple-300 hover:text-purple-600 transition-all shadow-sm"
              >
                ← Trang trước
              </Link>
            ) : (
              <span className="px-6 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed">
                ← Trang trước
              </span>
            )}
            
            <span className="font-medium text-gray-600">
              Trang {currentPage} / {totalPages}
            </span>

            {currentPage < totalPages ? (
              <Link
                href={`/?page=${currentPage + 1}`}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Trang sau →
              </Link>
            ) : (
              <span className="px-6 py-2.5 bg-gray-100 text-gray-400 rounded-xl cursor-not-allowed">
                Trang sau →
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
