import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { DeleteButton } from '@/components/blog/delete-button'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  // Lấy thông tin user hiện tại
  const { data: { user } } = await supabase.auth.getUser()

  // THỬ NGHIỆM: Tạm thời lấy tất cả bài viết để debug (bỏ .eq('author_id', user?.id))
  // Sau khi bài viết hiện lên, bạn có thể thêm lại dòng .eq để bảo mật
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Lỗi lấy dữ liệu từ Supabase:", error.message)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-black">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">Quản lý bài viết</h1>
          <p className="text-sm text-gray-500 mt-1">
            Số lượng bài viết tìm thấy: <span className="font-bold text-purple-600">{posts?.length || 0}</span>
          </p>
        </div>
        <Link
          href="/dashboard/posts/new"
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Viết bài mới
        </Link>
      </div>

      {posts && posts.length > 0 ? (
        <div className="bg-white shadow-xl shadow-purple-100/40 overflow-hidden border border-purple-100 sm:rounded-2xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-purple-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-purple-700 uppercase tracking-wider">Tiêu đề</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-purple-700 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-purple-700 uppercase tracking-wider">Ngày tạo</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-purple-700 uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{post.title}</div>
                    <div className="text-xs text-gray-500">{post.slug}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      post.status === 'published' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                    }`}>
                      {post.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(post.created_at).toLocaleDateString('vi-VN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                    <Link
                      href={`/dashboard/posts/edit/${post.id}`}
                      className="text-indigo-600 hover:text-indigo-900 transition-colors"
                    >
                      Sửa
                    </Link>
                    <DeleteButton id={post.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500">Bạn chưa có bài viết nào. Hãy tạo bài viết đầu tiên!</p>
        </div>
      )}
    </div>
  )
}