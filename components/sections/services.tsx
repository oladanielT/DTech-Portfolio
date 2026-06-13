'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getIcon } from '@/lib/icons'
import type { Service } from '@/lib/types'
import { Reveal } from '@/components/animations/reveal'
import { StaggerContainer, StaggerItem } from '@/components/animations/motion-primitives'

export function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-primary">WHAT I BUILD</p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-card-foreground sm:text-5xl">
            Services framed as outcomes, not features.
          </h2>
          <p className="mt-4 leading-relaxed text-foreground">
            Every project ends with something live and working — a store that
            takes payments, a system that books appointments, a site that
            converts.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = getIcon(service.icon)
            return (
              <StaggerItem key={service.number}>
              <motion.article
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-[0_20px_60px_rgba(108,99,255,0.15)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-sm text-muted-foreground">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold text-card-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-foreground">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    {service.stack}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary transition-transform group-hover:translate-x-0.5"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
