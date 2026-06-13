'use client'

import { motion } from 'framer-motion'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'
import type { SkillCategory, RadarPoint } from '@/lib/types'
import { Reveal } from '@/components/animations/reveal'

export function Skills({
  skillCategories,
  methodologies,
  radarData,
}: {
  skillCategories: SkillCategory[]
  methodologies: string[]
  radarData: RadarPoint[]
}) {
  return (
    <section id="skills" className="bg-[#0a0a0f] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">TECH STACK</p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Skills you can actually ship with.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* Radar */}
          <Reveal className="rounded-2xl border border-white/10 bg-card p-6">
            <h3 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
              Ask Me About
            </h3>
            <p className="mb-4 font-mono text-xs text-muted-foreground">
              proficiency across the stack
            </p>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="70%">
                  <PolarGrid stroke="rgba(255,255,255,0.12)" />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          {/* Progress bars */}
          <div className="grid gap-8 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <Reveal key={cat.category}>
                <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">
                  {cat.category}
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-foreground">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3 border-t border-white/10 pt-8">
          <span className="font-mono text-sm text-muted-foreground">
            Methodologies:
          </span>
          {methodologies.map((m) => (
            <span
              key={m}
              className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary"
            >
              {m}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
