'use client'

import { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HeroVisual } from './hero-visual'
import { ShineButton } from '@/components/animations/motion-primitives'

const phrases = ['websites', 'web apps', 'e-commerce stores', 'booking platforms']

const techBadges = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Laravel',
  'MySQL',
  'PostgreSQL',
  'Tailwind',
  'Stripe',
  'Prisma',
  'GSAP',
  'Framer Motion',
]

function useTypewriter() {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(phrases[0])
      return
    }

    const current = phrases[phraseIndex]
    const speed = deleting ? 50 : 110
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1400)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length === 0) {
          setDeleting(false)
          setPhraseIndex((p) => (p + 1) % phrases.length)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, phraseIndex])

  return text
}

function ParallaxBlob({
  className,
  delay,
  mouseX,
  mouseY,
  factor = 20,
}: {
  className: string
  delay: string
  mouseX: ReturnType<typeof useSpring>
  mouseY: ReturnType<typeof useSpring>
  factor?: number
}) {
  const x = useTransform(mouseX, (v) => v * factor)
  const y = useTransform(mouseY, (v) => v * factor)

  return (
    <motion.div
      className={`animate-blob absolute rounded-full ${className}`}
      style={{ x, y, animationDelay: delay }}
    />
  )
}

export function Hero({
  available = true,
  tagline = 'I Build Digital Products That Actually Work.',
}: {
  available?: boolean
  tagline?: string
}) {
  const typed = useTypewriter()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mouseX = useSpring(rawX, { stiffness: 60, damping: 20 })
  const mouseY = useSpring(rawY, { stiffness: 60, damping: 20 })

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width - 0.5)
    rawY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0f] pt-16"
      onMouseMove={onMouseMove}
    >
      <div className="noise-overlay pointer-events-none absolute inset-0" aria-hidden />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <ParallaxBlob
          className="-left-20 top-10 h-96 w-96 bg-primary/30 blur-[120px]"
          delay="0s"
          mouseX={mouseX}
          mouseY={mouseY}
        />
        <ParallaxBlob
          className="right-0 top-40 h-96 w-96 bg-accent/20 blur-[120px]"
          delay="-4s"
          mouseX={mouseX}
          mouseY={mouseY}
          factor={-15}
        />
        <ParallaxBlob
          className="bottom-0 left-1/3 h-80 w-80 bg-primary/20 blur-[120px]"
          delay="-8s"
          mouseX={mouseX}
          mouseY={mouseY}
          factor={12}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl flex-1"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {available && (
            <motion.div
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-xs text-accent">
                Currently Available for New Projects
              </span>
            </motion.div>
          )}

          <motion.h1
            variants={item}
            className="text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            {tagline.includes('Actually Work') ? (
              <>
                I Build Digital Products That{' '}
                <span className="bg-gradient-to-r from-primary via-[#8b85ff] to-accent bg-clip-text text-transparent">
                  Actually Work.
                </span>
              </>
            ) : (
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {tagline}
              </span>
            )}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            Full Stack Developer — Landing Pages · E-commerce · Booking Systems ·
            Academic Projects
          </motion.p>

          <motion.div variants={item} className="mt-4 font-mono text-base text-accent sm:text-lg">
            <span className="text-muted-foreground">I build </span>
            {typed}
            <span className="animate-blink ml-0.5 text-accent">|</span>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ShineButton
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </ShineButton>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, borderColor: 'rgba(108,99,255,0.6)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-foreground transition-colors hover:text-primary"
            >
              Let&apos;s Talk
            </motion.a>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      <div className="absolute bottom-0 left-0 w-full border-t border-white/10 bg-[#0a0a0f]/60 py-4 backdrop-blur-sm">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
            {[...techBadges, ...techBadges].map((badge, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-mono text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
