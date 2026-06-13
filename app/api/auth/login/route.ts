import { NextResponse } from 'next/server'
import { getAdminPassword, setSessionCookie } from '@/lib/auth'

export async function POST(request: Request) {
  const body = await request.json()
  const password = body.password as string

  if (!password || password !== getAdminPassword()) {
    return NextResponse.json({ ok: false, message: 'Invalid password' }, { status: 401 })
  }

  await setSessionCookie()
  return NextResponse.json({ ok: true })
}
