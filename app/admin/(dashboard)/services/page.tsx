'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { saveServicesAction } from '@/app/actions/admin'
import { serviceIconOptions } from '@/lib/icons'
import type { Service } from '@/lib/types'

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/admin/portfolio')
      .then((r) => r.json())
      .then((data) => setServices(data.services ?? []))
  }, [])

  function update(idx: number, field: keyof Service, value: string) {
    setServices((s) =>
      s.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    )
  }

  async function handleSave() {
    setLoading(true)
    try {
      await saveServicesAction(services)
      toast.success('Services updated')
    } catch {
      toast.error('Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="eyebrow text-accent">OFFERINGS</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">Services</h1>
      </div>

      {services.map((service, idx) => (
        <Card key={service.id}>
          <CardHeader>
            <CardTitle>Service {service.number}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Number</Label>
                <Input
                  value={service.number}
                  onChange={(e) => update(idx, 'number', e.target.value)}
                  className="mt-1 border-white/15 bg-white/5"
                />
              </div>
              <div>
                <Label>Icon</Label>
                <Select value={service.icon} onValueChange={(v) => update(idx, 'icon', v)}>
                  <SelectTrigger className="mt-1 border-white/15 bg-white/5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceIconOptions.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Title</Label>
              <Input
                value={service.title}
                onChange={(e) => update(idx, 'title', e.target.value)}
                className="mt-1 border-white/15 bg-white/5"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={service.description}
                onChange={(e) => update(idx, 'description', e.target.value)}
                className="mt-1 border-white/15 bg-white/5"
                rows={2}
              />
            </div>
            <div>
              <Label>Stack</Label>
              <Input
                value={service.stack}
                onChange={(e) => update(idx, 'stack', e.target.value)}
                className="mt-1 border-white/15 bg-white/5"
              />
            </div>
          </CardContent>
        </Card>
      ))}

      <button
        type="button"
        onClick={handleSave}
        disabled={loading}
        className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
      >
        {loading ? 'Saving...' : 'Save Services'}
      </button>
    </div>
  )
}
