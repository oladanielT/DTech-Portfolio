'use client'

import { motion } from 'framer-motion'
import { getIcon } from '@/lib/icons'
import type { ProcessStep } from '@/lib/types'
import { Reveal } from '@/components/animations/reveal'

export function Process({ steps }: { steps: ProcessStep[] }) {
  return (
    <section id="process" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-primary">HOW I WORK</p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-card-foreground sm:text-5xl">
            A clear process, no surprises.
          </h2>
          <p className="mt-4 leading-relaxed text-foreground">
            I work in agile sprints so you see progress every few days and can
            steer the project as it takes shape — not just at the end.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* connecting line on desktop */}
          <div className="absolute left-0 top-7 hidden h-px w-full bg-border lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = getIcon(step.icon)
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                    {step.timeline}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-card-foreground">
                    <span className="text-muted-foreground">{step.step}</span>{' '}
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-foreground">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <p className="leading-relaxed text-foreground">
            <span className="font-semibold text-primary">
              Why sprints work for you:
            </span>{' '}
            instead of disappearing for weeks, I deliver in short, focused cycles
            with check-ins at the end of each. You always know what&apos;s done,
            what&apos;s next, and where your budget is going.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
