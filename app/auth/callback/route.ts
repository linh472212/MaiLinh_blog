import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const origin = requestUrl.origin

  if (code) {
    const supabase = await createClient()
    // Đổi mã code xác thực từ GitHub lấy phiên đăng nhập (session)
    await supabase.auth.exchangeCodeForSession(code)
  }

  // Chuyển hướng người dùng về trang Dashboard sau khi đăng nhập thành công
  return NextResponse.redirect(`${origin}/dashboard`)
}

