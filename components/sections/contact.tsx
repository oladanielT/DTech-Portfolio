'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Check, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Reveal } from '@/components/animations/reveal'
import { submitContact } from '@/app/actions/contact'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  projectType: z.string().min(1, 'Select a project type'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Tell me a bit more (10+ characters)'),
})

type FormValues = z.infer<typeof schema>

import { getIcon } from '@/lib/icons'
import type { SocialLink } from '@/lib/types'

export function Contact({
  available = true,
  socials,
}: {
  available?: boolean
  socials: SocialLink[]
}) {
  const [success, setSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    const res = await submitContact(values)
    if (res.ok) {
      setSuccess(true)
      reset()
      toast.success(res.message)
    } else {
      toast.error(res.message)
    }
  }

  return (
    <section id="contact" className="bg-[#0a0a0f] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left — form */}
          <Reveal>
            <p className="eyebrow text-accent">GET IN TOUCH</p>
            <h2 className="mt-3 text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s build something.
            </h2>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-accent/30 bg-accent/10 p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-accent"
                >
                  <Check className="h-8 w-8 text-[#0a0a0f]" strokeWidth={3} />
                </motion.div>
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  Message sent!
                </h3>
                <p className="text-muted-foreground">
                  Thanks for reaching out. I&apos;ll reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-sm font-semibold text-accent"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Name
                    </Label>
                    <Input
                      id="name"
                      {...register('name')}
                      className="mt-1.5 border-white/15 bg-white/5 text-foreground"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email')}
                      className="mt-1.5 border-white/15 bg-white/5 text-foreground"
                      placeholder="you@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label className="text-foreground">Project Type</Label>
                    <Select
                      onValueChange={(v) =>
                        setValue('projectType', v, { shouldValidate: true })
                      }
                    >
                      <SelectTrigger className="mt-1.5 border-white/15 bg-white/5 text-foreground">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landing-page">Landing Page</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="booking">Booking System</SelectItem>
                        <SelectItem value="service-website">
                          Service Website
                        </SelectItem>
                        <SelectItem value="academic">Academic Project</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.projectType && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.projectType.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="budget" className="text-foreground">
                      Budget Range{' '}
                      <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="budget"
                      {...register('budget')}
                      className="mt-1.5 border-white/15 bg-white/5 text-foreground"
                      placeholder="e.g. $1k – $3k"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    rows={5}
                    {...register('message')}
                    className="mt-1.5 border-white/15 bg-white/5 text-foreground"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </Reveal>

          {/* Right — availability + socials */}
          <Reveal delay={1} className="flex flex-col gap-6 lg:pt-20">
            {available && (
              <div className="rounded-2xl border border-accent/30 bg-accent/10 p-6">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono text-sm font-semibold text-accent">
                    Currently Available for New Projects
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  I take on a limited number of projects at a time to keep quality
                  high. Reach out and I&apos;ll let you know my next opening.
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-card p-6">
              <h3 className="font-heading text-lg font-semibold text-card-foreground">
                Find me online
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {socials.map((s) => {
                  const Icon = getIcon(s.icon)
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                      {s.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
