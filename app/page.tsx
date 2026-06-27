import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const href = user ? '/dashboard' : '/auth/login'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-black text-indigo-600 tracking-tight">
          이기승 짱!짱!짱!
        </h1>
        <p className="text-gray-500 text-sm">나만의 가계부에 오신 걸 환영해요</p>
        <Link
          href={href}
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-8 py-3 rounded-xl text-sm transition-colors"
        >
          시작하기
        </Link>
      </div>
    </div>
  )
}
