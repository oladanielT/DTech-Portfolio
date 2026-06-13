'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Lock, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    setLoading(false)

    if (res.ok) {
      const from = searchParams.get('from') || '/admin'
      router.push(from)
      router.refresh()
    } else {
      toast.error('Invalid password')
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <div>
        <label htmlFor="password" className="text-sm font-medium text-foreground">
          Password
        </label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
          placeholder="Enter admin password"
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {loading ? 'Signing in...' : 'Sign In'}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  )
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f] px-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="animate-blob absolute -left-20 top-20 h-80 w-80 rounded-full bg-primary/25 blur-[120px]" />
        <div className="animate-blob absolute right-0 bottom-20 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-card p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
          <Lock className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-card-foreground">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to manage your portfolio, view analytics, and respond to messages.
        </p>

        <Suspense>
          <LoginForm />
        </Suspense>

        <p className="mt-6 text-center font-mono text-[11px] text-muted-foreground">
          Default: admin123 — set ADMIN_PASSWORD in .env.local
        </p>
      </div>
    </div>
  )
}
