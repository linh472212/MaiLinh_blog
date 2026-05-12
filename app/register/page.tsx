import { RegisterForm } from '@/components/auth/register-form'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-md w-full space-y-8 p-10 bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Đăng ký</h2>
          <p className="mt-2 text-gray-500">
            Tạo tài khoản để bắt đầu viết blog
          </p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}