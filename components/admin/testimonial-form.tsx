'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { saveTestimonialAction } from '@/app/actions/admin'
import type { Testimonial } from '@/lib/types'

export function TestimonialForm({
  testimonial,
  onDone,
}: {
  testimonial?: Testimonial
  onDone?: () => void
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    id: testimonial?.id,
    quote: testimonial?.quote ?? '',
    name: testimonial?.name ?? '',
    role: testimonial?.role ?? '',
    rating: testimonial?.rating ?? 5,
    published: testimonial?.published !== false,
  })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await saveTestimonialAction(form)
      toast.success(testimonial ? 'Testimonial updated' : 'Testimonial added')
      onDone?.()
      router.refresh()
    } catch {
      toast.error('Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label>Quote</Label>
        <Textarea
          value={form.quote}
          onChange={(e) => setForm({ ...form, quote: e.target.value })}
          className="mt-1.5 border-white/15 bg-white/5"
          rows={3}
          required
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1.5 border-white/15 bg-white/5"
            required
          />
        </div>
        <div>
          <Label>Role</Label>
          <Input
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="mt-1.5 border-white/15 bg-white/5"
          />
        </div>
      </div>
      <div>
        <Label>Rating (1-5)</Label>
        <Input
          type="number"
          min={1}
          max={5}
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
          className="mt-1.5 border-white/15 bg-white/5 w-24"
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => setForm({ ...form, published: e.target.checked })}
        />
        Published
      </label>
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
      >
        {loading ? 'Saving...' : 'Save'}
      </button>
    </form>
  )
}
