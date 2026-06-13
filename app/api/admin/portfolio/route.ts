import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/auth'
import { getPortfolioData } from '@/lib/store'

export async function GET() {
  const authed = await isAuthenticated()
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const data = await getPortfolioData()
  return NextResponse.json(data)
}
