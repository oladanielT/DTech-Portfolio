import { Search, PenTool, Code, Rocket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ProcessStep {
  step: string
  title: string
  description: string
  timeline: string
  icon: LucideIcon
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scoping',
    description:
      'We talk through your goals, audience, and must-have features. I map the project into clear sprints so you know exactly what you get.',
    timeline: 'Days 1–3',
    icon: Search,
  },
  {
    step: '02',
    title: 'Design & Planning',
    description:
      'I design the structure and key screens, choose the right tech stack, and confirm the plan with you before any code is written.',
    timeline: 'Days 3–6',
    icon: PenTool,
  },
  {
    step: '03',
    title: 'Build & Test',
    description:
      'I build in focused sprints with regular check-ins. You see progress every few days, and everything is tested as it ships.',
    timeline: 'Days 6–16',
    icon: Code,
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'I deploy to production, hand over everything, and stay available for fixes and improvements after go-live.',
    timeline: 'Days 16–21',
    icon: Rocket,
  },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Daniel delivered our store ahead of schedule and it just works. Sales started coming in the first week. Best developer I've hired.",
    name: 'Sarah Mensah',
    role: 'Founder, Urban Threads',
    rating: 5,
  },
  {
    quote:
      'Clear communication, clean code, and he actually understood our business. The booking system saved my team hours every week.',
    name: 'James Okafor',
    role: 'Owner, Vitality Wellness Clinic',
    rating: 5,
  },
  {
    quote:
      'He took my vague idea and turned it into a real MVP investors loved. Agile sprints meant I always knew where things stood.',
    name: 'Priya Sharma',
    role: 'Co-founder, LaunchPad',
    rating: 5,
  },
  {
    quote:
      'My final year project scored a distinction thanks to Daniel. The documentation and presentation support were a game changer.',
    name: 'Tunde Bello',
    role: 'Computer Science Graduate',
    rating: 5,
  },
]
