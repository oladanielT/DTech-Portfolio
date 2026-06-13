'use client'

import { ArrowUp } from 'lucide-react'
import { getIcon } from '@/lib/icons'
import type { SocialLink } from '@/lib/types'

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

export function Footer({
  name = 'Daniel',
  socials,
}: {
  name?: string
  socials: SocialLink[]
}) {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0f]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-heading text-lg font-bold text-primary-foreground">
                {name.charAt(0)}
              </span>
              <span className="font-heading text-lg font-semibold text-foreground">
                {name}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Full-stack developer building digital products that actually work
              — fast, clean, and scalable.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                Connect
              </h3>
              <div className="mt-4 flex gap-3">
                {socials.map((s) => {
                  const Icon = getIcon(s.icon)
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {name} · Built with Next.js + Framer
            Motion
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
