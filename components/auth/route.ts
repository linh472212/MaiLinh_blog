import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const origin = requestUrl.origin

  if (code) {
    const supabase = await createClient()
    // Đổi code lấy session
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error) {
      return NextResponse.redirect(`${origin}/login?message=${encodeURIComponent('Lỗi xác thực GitHub: ' + error.message)}`)
    }
  }

  // URL sau khi đăng nhập thành công
  return NextResponse.redirect(`${origin}/dashboard`) 
}