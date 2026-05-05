'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    if (error) alert(error.message)
    else {
      alert('Cập nhật mật khẩu thành công!')
      router.push('/login')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleUpdate} className="max-w-md w-full bg-white p-8 rounded-lg shadow space-y-4">
        <h2 className="text-2xl font-bold text-center">Đặt lại mật khẩu</h2>
        <input
          type="password"
          placeholder="Mật khẩu mới (tối thiểu 6 ký tự)"
          className="w-full p-2 border rounded"
          minLength={6}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button disabled={loading} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          {loading ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
        </button>
      </form>
    </div>
  )
}