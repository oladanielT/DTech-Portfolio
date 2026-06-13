import {
  Layout,
  ShoppingCart,
  CalendarCheck,
  Globe,
  GraduationCap,
  FlaskConical,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  number: string
  title: string
  description: string
  stack: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    number: '01',
    title: 'Landing Pages',
    description:
      'High-converting, animated landing pages that turn visitors into customers. Fast, responsive, and built to rank.',
    stack: 'React / Next.js / Tailwind / GSAP',
    icon: Layout,
  },
  {
    number: '02',
    title: 'E-commerce Sites',
    description:
      'Full online stores with secure checkout and inventory. You get a live store that takes payments from day one.',
    stack: 'Next.js / Stripe / Prisma / PostgreSQL',
    icon: ShoppingCart,
  },
  {
    number: '03',
    title: 'Booking Systems',
    description:
      'Automated scheduling that ends double-bookings. Customers book themselves while you focus on the work.',
    stack: 'React / Node.js / Calendly API / Auth',
    icon: CalendarCheck,
  },
  {
    number: '04',
    title: 'Service Websites',
    description:
      'Professional sites for businesses that need to be found and trusted online. Built to convert enquiries.',
    stack: 'React / Laravel / MySQL / REST API',
    icon: Globe,
  },
  {
    number: '05',
    title: 'Final Year Projects',
    description:
      'Full-stack academic projects with documentation and presentation support. Built to impress your examiners.',
    stack: 'Full stack + docs + presentation support',
    icon: GraduationCap,
  },
  {
    number: '06',
    title: 'PhD Web Projects',
    description:
      'Research portals, data visualization tools, and academic platforms tailored to your research goals.',
    stack: 'Research portals / data viz / academic tools',
    icon: FlaskConical,
  },
]
