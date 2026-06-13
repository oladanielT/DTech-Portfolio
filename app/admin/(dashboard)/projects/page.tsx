import Link from 'next/link'
import Image from 'next/image'
import { Plus, Pencil, ExternalLink } from 'lucide-react'
import { getPortfolioData } from '@/lib/store'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { DeleteProjectButton } from '@/components/admin/delete-project-button'

export default async function AdminProjectsPage() {
  const { projects } = await getPortfolioData()

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">PORTFOLIO</p>
          <h1 className="mt-2 font-heading text-3xl font-bold">Projects</h1>
          <p className="mt-1 text-muted-foreground">
            Manage case studies shown on your portfolio.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </Link>
      </div>

      <div className="grid gap-4">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardContent className="flex flex-wrap items-center gap-4 p-4">
              <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border border-white/10">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading font-semibold text-foreground">
                    {project.title}
                  </h3>
                  {project.featured && <Badge variant="accent">Featured</Badge>}
                  {project.published === false && <Badge variant="outline">Draft</Badge>}
                </div>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {project.category} · /projects/{project.slug}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-primary"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                <DeleteProjectButton id={project.id} title={project.title} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
