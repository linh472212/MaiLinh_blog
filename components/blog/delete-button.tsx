'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function DeleteButton({ id }: { id: string }) {
  const router = useRouter()
  const supabase = createClient()

  const handleDelete = async () => {
    if (confirm('Bạn có chắc chắn muốn xóa bài này không?')) {
      const { error } = await supabase.from('posts').delete().eq('id', id)
      if (error) alert(error.message)
      else router.refresh()
    }
  }

  return (
    <button onClick={handleDelete} className="text-red-600 hover:text-red-900 text-sm font-medium">
      Xóa
    </button>
  )
}