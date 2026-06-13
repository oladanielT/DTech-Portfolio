'use server'

import { addContactMessage } from '@/lib/store'
import { trackEvent } from '@/lib/analytics'

export interface ContactState {
  ok: boolean
  message: string
}

export async function submitContact(data: {
  name: string
  email: string
  projectType: string
  budget?: string
  message: string
}): Promise<ContactState> {
  if (!data.name || !data.email || !data.message) {
    return { ok: false, message: 'Missing required fields.' }
  }

  await addContactMessage({
    name: data.name,
    email: data.email,
    projectType: data.projectType,
    budget: data.budget,
    message: data.message,
  })

  await trackEvent({
    type: 'contact_submit',
    path: '/#contact',
    metadata: { projectType: data.projectType },
  })

  return {
    ok: true,
    message: "Thanks! I'll get back to you within 24 hours.",
  }
}
