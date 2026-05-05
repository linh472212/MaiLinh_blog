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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-black">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Simple Blog</h1>
        <p className="mt-3 text-xl text-gray-500 italic">
          Trang {currentPage} / {totalPages} (Tổng cộng {count || 0} bài viết)
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <article key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                <Link href={`/posts/${post.slug}`} className="hover:text-blue-600 transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 line-clamp-3 mb-4 flex-grow">
                {post.content?.substring(0, 150) || "Nội dung đang cập nhật..."}
              </p>
              <div className="text-sm text-gray-400 border-t pt-4">
                {new Date(post.created_at).toLocaleDateString('vi-VN')}
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full text-center py-10">
             <p className="text-gray-500">Hết bài viết ở trang này rồi!</p>
             <Link href="/" className="text-blue-600 hover:underline">Quay lại trang 1</Link>
          </div>
        )}
      </div>

      {/* Điều hướng trang */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-6 border-t pt-8">
          <Link
            href={`/?page=${currentPage - 1}`}
            className={`px-4 py-2 rounded-lg border bg-white shadow-sm ${
              currentPage <= 1 ? 'pointer-events-none opacity-40 bg-gray-50' : 'hover:bg-gray-50'
            }`}
          >
            ← Trang trước
          </Link>

          <span className="text-sm font-semibold text-gray-700">
            Trang {currentPage} của {totalPages}
          </span>

          <Link
            href={`/?page=${currentPage + 1}`}
            className={`px-4 py-2 rounded-lg border bg-white shadow-sm ${
              currentPage >= totalPages ? 'pointer-events-none opacity-40 bg-gray-50' : 'hover:bg-gray-50'
            }`}
          >
            Trang sau →
          </Link>
        </div>
      )}
    </main>
  )
}