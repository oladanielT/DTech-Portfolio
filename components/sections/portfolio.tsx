'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ProjectMockupImage } from '@/components/ui/project-mockup-image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Github } from '@/components/ui/brand-icons'
import { projectFilters, type Project, type ProjectCategory } from '@/lib/types'
import { Reveal } from '@/components/animations/reveal'
import { TiltCard } from '@/components/animations/motion-primitives'

function TechBadge({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-muted-foreground">
      {label}
    </span>
  )
}

export function Portfolio({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [visible, setVisible] = useState(4)

  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  const filtered =
    filter === 'All' ? rest : rest.filter((p) => p.category === filter)
  const shown = filtered.slice(0, visible)

  return (
    <section id="portfolio" className="bg-[#0a0a0f] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">SELECTED WORK</p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Projects with real outcomes.
          </h2>
        </Reveal>

        {/* Featured project */}
        {featured && (
          <Reveal className="mt-12">
            <TiltCard>
            <article className="group grid overflow-hidden rounded-3xl border border-white/10 bg-card lg:grid-cols-2">
              <div className="relative overflow-hidden p-4 lg:p-6 lg:pr-0">
                <ProjectMockupImage
                  slug={featured.slug}
                  src={featured.image}
                  alt={`${featured.title} screenshot`}
                  priority
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-10">
                <span className="font-mono text-xs text-accent">
                  FEATURED · {featured.category}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold text-card-foreground sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {featured.problem}
                </p>
                <p className="mt-3 font-mono text-sm text-accent">
                  {featured.outcome}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <TechBadge key={t} label={t} />
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/projects/${featured.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={featured.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Site
                  </a>
                </div>
              </div>
            </article>
            </TiltCard>
          </Reveal>
        )}

        {/* Filters */}
        <Reveal className="mt-12 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFilter(f)
                setVisible(4)
              }}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card transition-shadow hover:shadow-[0_20px_60px_rgba(108,99,255,0.12)]"
              >
                <div className="relative overflow-hidden p-3 pb-0">
                  <ProjectMockupImage
                    slug={project.slug}
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-3 bottom-0 flex items-center justify-center gap-3 rounded-xl bg-[#0a0a0f]/75 opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:opacity-100">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                    >
                      Case Study
                    </Link>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-foreground backdrop-blur"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-foreground backdrop-blur"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs text-accent">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-card-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-muted-foreground">
                    {project.outcome}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <TechBadge key={t} label={t} />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible < filtered.length && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + 2)}
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
