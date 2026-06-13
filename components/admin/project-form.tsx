'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { saveProjectAction } from '@/app/actions/admin'
import type { Project, ProjectCategory } from '@/lib/types'
import { projectFilters } from '@/lib/types'

const categories = projectFilters.filter((f) => f !== 'All') as ProjectCategory[]

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    id: project?.id,
    title: project?.title ?? '',
    slug: project?.slug ?? '',
    category: project?.category ?? ('Websites' as ProjectCategory),
    image: project?.image ?? '/images/projects/default.svg',
    tech: project?.tech?.join(', ') ?? '',
    outcome: project?.outcome ?? '',
    problem: project?.problem ?? '',
    solution: project?.solution ?? '',
    role: project?.role ?? '',
    github: project?.github ?? '',
    live: project?.live ?? '',
    featured: project?.featured ?? false,
    published: project?.published !== false,
  })

  function update(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      await saveProjectAction({
        ...form,
        tech: form.tech.split(',').map((t) => t.trim()).filter(Boolean),
      })
      toast.success(project ? 'Project updated' : 'Project created')
      router.push('/admin/projects')
      router.refresh()
    } catch {
      toast.error('Failed to save project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label>Title</Label>
          <Input
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            className="mt-1.5 border-white/15 bg-white/5"
            required
          />
        </div>
        <div>
          <Label>Slug</Label>
          <Input
            value={form.slug}
            onChange={(e) => update('slug', e.target.value)}
            className="mt-1.5 border-white/15 bg-white/5"
            placeholder="auto-generated from title"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label>Category</Label>
          <Select value={form.category} onValueChange={(v) => update('category', v)}>
            <SelectTrigger className="mt-1.5 border-white/15 bg-white/5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Image URL</Label>
          <Input
            value={form.image}
            onChange={(e) => update('image', e.target.value)}
            className="mt-1.5 border-white/15 bg-white/5"
          />
        </div>
      </div>

      <div>
        <Label>Tech Stack (comma-separated)</Label>
        <Input
          value={form.tech}
          onChange={(e) => update('tech', e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
          placeholder="Next.js, TypeScript, Tailwind"
        />
      </div>

      <div>
        <Label>Outcome</Label>
        <Input
          value={form.outcome}
          onChange={(e) => update('outcome', e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
        />
      </div>

      <div>
        <Label>Problem</Label>
        <Textarea
          value={form.problem}
          onChange={(e) => update('problem', e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
          rows={3}
        />
      </div>

      <div>
        <Label>Solution</Label>
        <Textarea
          value={form.solution}
          onChange={(e) => update('solution', e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
          rows={3}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label>Role</Label>
          <Input
            value={form.role}
            onChange={(e) => update('role', e.target.value)}
            className="mt-1.5 border-white/15 bg-white/5"
          />
        </div>
        <div>
          <Label>Live URL</Label>
          <Input
            value={form.live}
            onChange={(e) => update('live', e.target.value)}
            className="mt-1.5 border-white/15 bg-white/5"
          />
        </div>
      </div>

      <div>
        <Label>GitHub URL</Label>
        <Input
          value={form.github}
          onChange={(e) => update('github', e.target.value)}
          className="mt-1.5 border-white/15 bg-white/5"
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => update('featured', e.target.checked)}
            className="rounded border-white/20"
          />
          Featured project
        </label>
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => update('published', e.target.checked)}
            className="rounded border-white/20"
          />
          Published
        </label>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
        >
          {loading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-white/15 px-6 py-2.5 font-semibold text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
