'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

function getVisitorId() {
  const key = 'portfolio_visitor_id'
  let id = localStorage.getItem(key)
  if (!id) {
    id = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`
    localStorage.setItem(key, id)
  }
  return id
}

export function PageTracker() {
  const pathname = usePathname()
  const lastTracked = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return
    if (lastTracked.current === pathname) return
    lastTracked.current = pathname

    const isProject = pathname.startsWith('/projects/')
    const slug = isProject ? pathname.split('/').pop() : undefined

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: isProject ? 'project_view' : 'page_view',
        path: pathname,
        visitorId: getVisitorId(),
        metadata: slug ? { slug } : undefined,
      }),
    }).catch(() => {})
  }, [pathname])

  return null
}
