'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Download, Minus, Plus } from 'lucide-react'
import { Reveal } from '@/components/animations/reveal'
import { Float } from '@/components/animations/motion-primitives'
import type { SiteSettings } from '@/lib/types'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCount(value)
      return
    }
    let start: number | null = null
    const duration = 1500
    const tick = (t: number) => {
      if (start === null) start = t
      const progress = Math.min((t - start) / duration, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, value])

  return (
    <span ref={ref} className="font-heading text-4xl font-bold text-primary sm:text-5xl">
      {count}
      {suffix}
    </span>
  )
}

function LiveWidget() {
  const [count, setCount] = useState(60)
  const pct = Math.min(Math.max(count, 0), 100)

  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0a0f] p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-destructive/70" />
        <span className="h-3 w-3 rounded-full bg-accent/70" />
        <span className="h-3 w-3 rounded-full bg-primary/70" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">
          live-widget.tsx
        </span>
      </div>
      <p className="mb-4 font-mono text-xs text-muted-foreground">
        {'// try it — adjust the value'}
      </p>
      <div className="flex items-center justify-center gap-4">
        <div className="relative h-28 w-28">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 42}
              strokeDashoffset={2 * Math.PI * 42 * (1 - pct / 100)}
              style={{ transition: 'stroke-dashoffset 0.4s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-heading text-2xl font-bold text-foreground">
            {pct}%
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setCount((c) => Math.min(c + 10, 100))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform hover:scale-105"
            aria-label="Increase"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCount((c) => Math.max(c - 10, 0))}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-foreground transition-colors hover:border-primary"
            aria-label="Decrease"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function About({ settings }: { settings: SiteSettings }) {
  return (
    <section id="about" className="relative bg-[#0a0a0f] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — profile + widget */}
          <Reveal className="flex flex-col gap-6">
            <Float amplitude={6} delay={0.3}>
            <div className="relative mx-auto w-fit">
              <div className="animate-border-pulse rounded-2xl bg-gradient-to-br from-primary to-accent p-1">
                <Image
                  src={settings.profileImage || '/images/daniel-profile.svg'}
                  alt={`${settings.name}, full-stack developer`}
                  width={360}
                  height={360}
                  className="h-[300px] w-[300px] rounded-xl object-cover sm:h-[360px] sm:w-[360px]"
                  priority
                />
              </div>
            </div>
            </Float>
            <LiveWidget />
          </Reveal>

          {/* Right — story */}
          <div>
            <Reveal>
              <p className="eyebrow text-accent">WHO IS DANIEL</p>
              <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                A developer who ships.
              </h2>
            </Reveal>

            <Reveal delay={1}>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                {settings.aboutParagraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      i === settings.aboutParagraphs.length - 1
                        ? 'font-medium text-foreground'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-xs text-accent">
                  Agile / Scrum Practitioner
                </span>
                <a
                  href="/resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {settings.stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col"
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <span className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
