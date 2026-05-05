import { PostForm } from '@/components/blog/post-form'

export default function NewPostPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Tạo bài viết mới</h1>
      <PostForm />
    </div>
  )
}