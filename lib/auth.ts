import { cookies } from 'next/headers'
import { createSessionToken, verifySessionToken } from './auth-crypto'

export const SESSION_COOKIE = 'portfolio_admin_session'
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'admin123'
}

export async function isAuthenticated() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  return verifySessionToken(token)
}

export async function setSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_MS / 1000,
  })
}

export async function clearSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}
