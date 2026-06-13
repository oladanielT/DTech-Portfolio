export type ProjectCategory = 'Websites' | 'E-commerce' | 'Booking' | 'Academic'

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  image: string
  tech: string[]
  outcome: string
  problem: string
  solution: string
  role: string
  github: string
  live: string
  featured?: boolean
  published?: boolean
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  rating: number
  published?: boolean
}

export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface RadarPoint {
  axis: string
  value: number
}

export interface Service {
  id: string
  number: string
  title: string
  description: string
  stack: string
  icon: string
}

export interface ProcessStep {
  id: string
  step: string
  title: string
  description: string
  timeline: string
  icon: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface SiteSettings {
  name: string
  title: string
  tagline: string
  available: boolean
  email: string
  stats: StatItem[]
  socials: SocialLink[]
  aboutParagraphs: string[]
  profileImage: string
}

export interface PortfolioData {
  projects: Project[]
  testimonials: Testimonial[]
  skillCategories: SkillCategory[]
  methodologies: string[]
  radarData: RadarPoint[]
  services: Service[]
  processSteps: ProcessStep[]
  settings: SiteSettings
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  projectType: string
  budget?: string
  message: string
  read: boolean
  createdAt: string
}

export interface AnalyticsEvent {
  id: string
  type: 'page_view' | 'project_view' | 'contact_submit'
  path: string
  metadata?: Record<string, string>
  visitorId?: string
  createdAt: string
}

export interface AnalyticsStore {
  events: AnalyticsEvent[]
}

export const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'Websites',
  'E-commerce',
  'Booking',
  'Academic',
]
