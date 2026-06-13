'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Testimonial } from '@/lib/types'
import { Reveal } from '@/components/animations/reveal'

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="flex w-[340px] shrink-0 flex-col rounded-2xl border-l-4 border-primary bg-[#1e293b] p-7 sm:w-[400px]">
      <Quote className="h-8 w-8 text-primary/40" />
      <div className="mt-3 flex gap-1">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>
      <p className="mt-4 flex-1 leading-relaxed text-[#f4f3ff]">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="font-heading font-semibold text-[#f4f3ff]">{t.name}</p>
        <p className="font-mono text-xs text-[#94a3b8]">{t.role}</p>
      </div>
    </article>
  )
}

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const row = [...testimonials, ...testimonials]

  return (
    <section className="overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-primary">KIND WORDS</p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-card-foreground sm:text-5xl">
            Clients who&apos;d hire me again.
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />

        <motion.div
          className="flex w-max gap-6 px-4 hover:[animation-play-state:paused]"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          {row.map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} t={t} />
          ))}
        </motion.div>
      </div>

      <p className="mt-6 text-center font-mono text-xs text-muted-foreground">
        Trusted by founders, clinics, and graduates
      </p>
    </section>
  )
}
