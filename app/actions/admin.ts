'use server'

import { revalidatePath } from 'next/cache'
import { isAuthenticated } from '@/lib/auth'
import {
  upsertProject,
  deleteProject,
  upsertTestimonial,
  deleteTestimonial,
  updateSkills,
  updateServices,
  updateSettings,
  markMessageRead,
  deleteMessage,
} from '@/lib/store'
import type { PortfolioData, Project, Testimonial, Service } from '@/lib/types'

async function requireAuth() {
  const authed = await isAuthenticated()
  if (!authed) throw new Error('Unauthorized')
}

export async function saveProjectAction(project: Partial<Project> & { title: string }) {
  await requireAuth()
  await upsertProject(project)
  revalidatePath('/')
  revalidatePath('/admin/projects')
  revalidatePath('/projects/[slug]', 'page')
  return { ok: true }
}

export async function deleteProjectAction(id: string) {
  await requireAuth()
  await deleteProject(id)
  revalidatePath('/')
  revalidatePath('/admin/projects')
  return { ok: true }
}

export async function saveTestimonialAction(
  testimonial: Partial<Testimonial> & { quote: string; name: string }
) {
  await requireAuth()
  await upsertTestimonial(testimonial)
  revalidatePath('/')
  revalidatePath('/admin/testimonials')
  return { ok: true }
}

export async function deleteTestimonialAction(id: string) {
  await requireAuth()
  await deleteTestimonial(id)
  revalidatePath('/')
  revalidatePath('/admin/testimonials')
  return { ok: true }
}

export async function saveSkillsAction(
  skillCategories: PortfolioData['skillCategories'],
  methodologies: string[],
  radarData: PortfolioData['radarData']
) {
  await requireAuth()
  await updateSkills(skillCategories, methodologies, radarData)
  revalidatePath('/')
  revalidatePath('/admin/skills')
  return { ok: true }
}

export async function saveServicesAction(services: Service[]) {
  await requireAuth()
  await updateServices(services)
  revalidatePath('/')
  revalidatePath('/admin/services')
  return { ok: true }
}

export async function saveSettingsAction(settings: PortfolioData['settings']) {
  await requireAuth()
  await updateSettings(settings)
  revalidatePath('/')
  revalidatePath('/admin/settings')
  return { ok: true }
}

export async function markMessageReadAction(id: string, read: boolean) {
  await requireAuth()
  await markMessageRead(id, read)
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
  return { ok: true }
}

export async function deleteMessageAction(id: string) {
  await requireAuth()
  await deleteMessage(id)
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
  return { ok: true }
}
