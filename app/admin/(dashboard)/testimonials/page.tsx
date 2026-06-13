'use client'

import { useEffect, useState } from 'react'
import { Star, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TestimonialForm } from '@/components/admin/testimonial-form'
import { deleteTestimonialAction } from '@/app/actions/admin'
import type { Testimonial } from '@/lib/types'

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Testimonial | null>(null)

  useEffect(() => {
    fetch('/api/admin/portfolio')
      .then((r) => r.json())
      .then((data) => setTestimonials(data.testimonials ?? []))
  }, [])

  async function handleDelete(id: string) {
    if (!confirm('Delete this testimonial?')) return
    await deleteTestimonialAction(id)
    setTestimonials((t) => t.filter((x) => x.id !== id))
    toast.success('Deleted')
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">SOCIAL PROOF</p>
          <h1 className="mt-2 font-heading text-3xl font-bold">Testimonials</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null)
            setShowForm(true)
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {showForm && (
        <Card>
          <CardContent className="p-6">
            <TestimonialForm
              testimonial={editing ?? undefined}
              onDone={() => {
                setShowForm(false)
                setEditing(null)
                fetch('/api/admin/portfolio')
                  .then((r) => r.json())
                  .then((data) => setTestimonials(data.testimonials ?? []))
              }}
            />
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {testimonials.map((t) => (
          <Card key={t.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading font-semibold">{t.name}</p>
                    {t.published === false && <Badge variant="outline">Draft</Badge>}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">{t.role}</p>
                  <div className="mt-2 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(t)
                      setShowForm(true)
                    }}
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-sm hover:text-primary"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
