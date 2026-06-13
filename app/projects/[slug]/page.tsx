import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProjectMockupImage } from '@/components/ui/project-mockup-image'
import type { Metadata } from 'next'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Github } from '@/components/ui/brand-icons'
import { getPublishedProjects, getProjectBySlug } from '@/lib/store'

export async function generateStaticParams() {
  const projects = await getPublishedProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: `${project.title} — Case Study | Daniel`,
    description: project.problem,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.problem,
      images: [project.image],
    },
  }
}

const detailRows = (project: Awaited<ReturnType<typeof getProjectBySlug>>) => [
  { label: 'The Problem', value: project!.problem },
  { label: 'My Solution', value: project!.solution },
  { label: 'Outcome', value: project!.outcome },
  { label: 'My Role', value: project!.role },
]

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) notFound()

  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>

        <span className="mt-8 block font-mono text-xs text-accent">
          {project.category}
        </span>
        <h1 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <ProjectMockupImage
            slug={project.slug}
            src={project.image}
            alt={`${project.title} screenshot`}
            priority
            className="shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          />
        </div>

        <div className="mt-12 space-y-8">
          {detailRows(project).map((row) => (
            <div key={row.label} className="border-l-2 border-primary pl-6">
              <h2 className="font-mono text-sm uppercase tracking-wider text-accent">
                {row.label}
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {row.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            <ExternalLink className="h-4 w-4" />
            Visit Live Site
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-foreground transition-colors hover:border-primary"
          >
            <Github className="h-4 w-4" />
            View Code
          </a>
        </div>

        <div className="mt-16 rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Want something like this?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Let&apos;s talk about your project.
          </p>
          <Link
            href="/#contact"
            className="mt-5 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </main>
  )
}
