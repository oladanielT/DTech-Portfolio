'use client'

import { motion } from 'framer-motion'
import { Float } from '@/components/animations/motion-primitives'

export function HeroVisual() {
  return (
    <div className="relative hidden lg:block" aria-hidden>
      <Float amplitude={10} delay={0.5}>
        <motion.div
          initial={{ opacity: 0, x: 40, rotateY: -12 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[420px]"
          style={{ perspective: 1200 }}
        >
          <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#12101f] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[10px] text-muted-foreground">
                danielbuilds.com
              </span>
            </div>
            <div className="space-y-3 p-5">
              <motion.div
                className="h-3 w-3/4 rounded-full bg-primary/40"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <motion.div
                className="h-2 w-1/2 rounded-full bg-white/10"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
              />
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="aspect-video rounded-lg border border-white/10 bg-gradient-to-br from-primary/20 to-accent/10"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                  />
                ))}
              </div>
              <motion.div
                className="mt-2 h-9 rounded-lg bg-primary/80"
                animate={{ boxShadow: ['0 0 0 0 rgba(108,99,255,0.4)', '0 0 0 8px rgba(108,99,255,0)', '0 0 0 0 rgba(108,99,255,0.4)'] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </div>
          </div>

          <motion.div
            className="absolute -bottom-6 -left-8 rounded-xl border border-accent/30 bg-[#0a0a0f]/90 px-4 py-3 shadow-xl backdrop-blur"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <p className="font-mono text-[10px] text-accent">LIVE</p>
            <p className="font-heading text-sm font-semibold text-foreground">50+ Projects</p>
          </motion.div>

          <motion.div
            className="absolute -right-6 top-16 rounded-xl border border-primary/30 bg-[#0a0a0f]/90 px-4 py-3 shadow-xl backdrop-blur"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <p className="font-mono text-[10px] text-primary">100%</p>
            <p className="text-sm text-muted-foreground">Client Satisfaction</p>
          </motion.div>
        </motion.div>
      </Float>
    </div>
  )
}
