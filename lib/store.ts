import { promises as fs } from 'fs'
import path from 'path'
import { projects as seedProjects } from '@/data/projects'
import { skillCategories, methodologies, radarData } from '@/data/skills'
import { services as seedServices } from '@/data/services'
import { processSteps as seedProcess, testimonials as seedTestimonials } from '@/data/process'
import {
  resolveProjectImage,
  defaultProfileImage,
} from './project-images'
import type {
  ContactMessage,
  PortfolioData,
  Project,
  Testimonial,
  Service,
  ProcessStep,
} from './types'

const DATA_DIR = path.join(process.cwd(), 'data', 'store')
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json')
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json')

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

function buildSeedData(): PortfolioData {
  return {
    projects: seedProjects.map((p) => ({
      ...p,
      id: generateId(),
      image: resolveProjectImage(p.slug, p.image),
      published: true,
    })),
    testimonials: seedTestimonials.map((t) => ({
      ...t,
      id: generateId(),
      published: true,
    })),
    skillCategories,
    methodologies,
    radarData,
    services: seedServices.map((s, i) => ({
      id: generateId(),
      number: s.number,
      title: s.title,
      description: s.description,
      stack: s.stack,
      icon: ['Layout', 'ShoppingCart', 'CalendarCheck', 'Globe', 'GraduationCap', 'FlaskConical'][i],
    })),
    processSteps: seedProcess.map((s, i) => ({
      id: generateId(),
      step: s.step,
      title: s.title,
      description: s.description,
      timeline: s.timeline,
      icon: ['Search', 'PenTool', 'Code', 'Rocket'][i],
    })),
    settings: {
      name: 'Daniel',
      title: 'Full Stack Developer',
      tagline: 'I Build Digital Products That Actually Work.',
      available: true,
      email: 'hello@danielbuilds.com',
      stats: [
        { value: 50, suffix: '+', label: 'Projects Delivered' },
        { value: 3, suffix: '+', label: 'Years Experience' },
        { value: 100, suffix: '%', label: 'Client Satisfaction' },
      ],
      socials: [
        { label: 'GitHub', icon: 'Github', href: 'https://github.com' },
        { label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com' },
        { label: 'Twitter / X', icon: 'Twitter', href: 'https://twitter.com' },
        { label: 'WhatsApp', icon: 'MessageCircle', href: 'https://wa.me/2340000000000' },
      ],
      aboutParagraphs: [
        "I'm Daniel, a full-stack developer with 3+ years turning ideas into live, working products. I've built everything from e-commerce stores to booking systems and academic research platforms.",
        'I got into development because I love the moment something clicks — when a messy problem becomes a clean, fast solution that people actually use. That obsession with quality drives every project I take on.',
        "Let's build something great together.",
      ],
      profileImage: defaultProfileImage,
    },
  }
}

function hydrateImages(data: PortfolioData): PortfolioData {
  return {
    ...data,
    projects: data.projects.map((p) => ({
      ...p,
      image: resolveProjectImage(p.slug, p.image),
    })),
    settings: {
      ...data.settings,
      profileImage:
        !data.settings.profileImage || data.settings.profileImage.includes('placeholder')
          ? defaultProfileImage
          : data.settings.profileImage,
    },
  }
}

async function readPortfolio(): Promise<PortfolioData> {
  await ensureDir()
  try {
    const raw = await fs.readFile(PORTFOLIO_FILE, 'utf-8')
    const parsed = JSON.parse(raw) as PortfolioData
    const needsImageMigration = parsed.projects.some(
      (p) => !p.image || p.image.includes('placeholder')
    )
    const data = hydrateImages(parsed)
    if (needsImageMigration) await writePortfolio(data)
    return data
  } catch {
    const seed = buildSeedData()
    await writePortfolio(seed)
    return seed
  }
}

async function writePortfolio(data: PortfolioData) {
  await ensureDir()
  await fs.writeFile(PORTFOLIO_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

async function readMessages(): Promise<ContactMessage[]> {
  await ensureDir()
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf-8')
    return JSON.parse(raw) as ContactMessage[]
  } catch {
    return []
  }
}

async function writeMessages(messages: ContactMessage[]) {
  await ensureDir()
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8')
}

export async function getPortfolioData(): Promise<PortfolioData> {
  return readPortfolio()
}

export async function getPublishedProjects(): Promise<Project[]> {
  const data = await readPortfolio()
  return data.projects.filter((p) => p.published !== false)
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const data = await readPortfolio()
  return data.projects.find((p) => p.slug === slug && p.published !== false)
}

export async function savePortfolioData(data: PortfolioData) {
  await writePortfolio(data)
}

export async function upsertProject(project: Partial<Project> & { title: string }) {
  const data = await readPortfolio()
  const slug = project.slug || slugify(project.title)

  if (project.id) {
    const idx = data.projects.findIndex((p) => p.id === project.id)
    if (idx >= 0) {
      data.projects[idx] = { ...data.projects[idx], ...project, slug } as Project
    }
  } else {
    data.projects.push({
      id: generateId(),
      slug,
      title: project.title,
      category: project.category ?? 'Websites',
      image: project.image ?? '/placeholder.svg',
      tech: project.tech ?? [],
      outcome: project.outcome ?? '',
      problem: project.problem ?? '',
      solution: project.solution ?? '',
      role: project.role ?? '',
      github: project.github ?? '',
      live: project.live ?? '',
      featured: project.featured ?? false,
      published: project.published ?? true,
    })
  }

  if (project.featured) {
    data.projects = data.projects.map((p) =>
      p.slug === slug ? p : { ...p, featured: false }
    )
  }

  await writePortfolio(data)
  return data.projects.find((p) => p.slug === slug)!
}

export async function deleteProject(id: string) {
  const data = await readPortfolio()
  data.projects = data.projects.filter((p) => p.id !== id)
  await writePortfolio(data)
}

export async function upsertTestimonial(testimonial: Partial<Testimonial> & { quote: string; name: string }) {
  const data = await readPortfolio()

  if (testimonial.id) {
    const idx = data.testimonials.findIndex((t) => t.id === testimonial.id)
    if (idx >= 0) {
      data.testimonials[idx] = { ...data.testimonials[idx], ...testimonial } as Testimonial
    }
  } else {
    data.testimonials.push({
      id: generateId(),
      quote: testimonial.quote,
      name: testimonial.name,
      role: testimonial.role ?? '',
      rating: testimonial.rating ?? 5,
      published: testimonial.published ?? true,
    })
  }

  await writePortfolio(data)
}

export async function deleteTestimonial(id: string) {
  const data = await readPortfolio()
  data.testimonials = data.testimonials.filter((t) => t.id !== id)
  await writePortfolio(data)
}

export async function updateSkills(
  skillCategories: PortfolioData['skillCategories'],
  methodologies: string[],
  radarData: PortfolioData['radarData']
) {
  const data = await readPortfolio()
  data.skillCategories = skillCategories
  data.methodologies = methodologies
  data.radarData = radarData
  await writePortfolio(data)
}

export async function updateServices(services: Service[]) {
  const data = await readPortfolio()
  data.services = services
  await writePortfolio(data)
}

export async function updateProcessSteps(steps: ProcessStep[]) {
  const data = await readPortfolio()
  data.processSteps = steps
  await writePortfolio(data)
}

export async function updateSettings(settings: PortfolioData['settings']) {
  const data = await readPortfolio()
  data.settings = settings
  await writePortfolio(data)
}

export async function addContactMessage(
  message: Omit<ContactMessage, 'id' | 'read' | 'createdAt'>
) {
  const messages = await readMessages()
  const entry: ContactMessage = {
    ...message,
    id: generateId(),
    read: false,
    createdAt: new Date().toISOString(),
  }
  messages.unshift(entry)
  await writeMessages(messages)
  return entry
}

export async function getContactMessages() {
  return readMessages()
}

export async function markMessageRead(id: string, read = true) {
  const messages = await readMessages()
  const idx = messages.findIndex((m) => m.id === id)
  if (idx >= 0) {
    messages[idx].read = read
    await writeMessages(messages)
  }
}

export async function deleteMessage(id: string) {
  const messages = await readMessages()
  await writeMessages(messages.filter((m) => m.id !== id))
}

export async function getUnreadMessageCount() {
  const messages = await readMessages()
  return messages.filter((m) => !m.read).length
}
