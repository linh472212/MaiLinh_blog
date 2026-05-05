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
          <h1 className="text-3xl font-bold text-gray-900">Quản lý bài viết</h1>
          <p className="text-sm text-gray-500 mt-1">
            Số lượng bài viết tìm thấy: <span className="font-bold text-blue-600">{posts?.length || 0}</span>
          </p>
        </div>
        <Link
          href="/dashboard/posts/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          Viết bài mới
        </Link>
      </div>

      {posts && posts.length > 0 ? (
        <div className="bg-white shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tiêu đề</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày tạo</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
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
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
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
                      className="text-blue-600 hover:text-blue-900"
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