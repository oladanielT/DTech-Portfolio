import { NextResponse } from 'next/server'
import { trackEvent } from '@/lib/analytics'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type, path, metadata, visitorId } = body

    if (!type || !path) {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    if (!['page_view', 'project_view', 'contact_submit'].includes(type)) {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    await trackEvent({ type, path, metadata, visitorId })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
