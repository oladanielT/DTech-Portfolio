import { promises as fs } from 'fs'
import path from 'path'
import type { AnalyticsEvent, AnalyticsStore } from './types'

const DATA_DIR = path.join(process.cwd(), 'data', 'store')
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json')
const MAX_EVENTS = 10000

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

async function readAnalytics(): Promise<AnalyticsStore> {
  await ensureDir()
  try {
    const raw = await fs.readFile(ANALYTICS_FILE, 'utf-8')
    return JSON.parse(raw) as AnalyticsStore
  } catch {
    return { events: [] }
  }
}

async function writeAnalytics(store: AnalyticsStore) {
  await ensureDir()
  await fs.writeFile(ANALYTICS_FILE, JSON.stringify(store, null, 2), 'utf-8')
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export async function trackEvent(
  event: Omit<AnalyticsEvent, 'id' | 'createdAt'>
) {
  const store = await readAnalytics()
  store.events.push({
    ...event,
    id: generateId(),
    createdAt: new Date().toISOString(),
  })

  if (store.events.length > MAX_EVENTS) {
    store.events = store.events.slice(-MAX_EVENTS)
  }

  await writeAnalytics(store)
}

export async function getAnalyticsSummary(days = 30) {
  const store = await readAnalytics()
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000
  const events = store.events.filter(
    (e) => new Date(e.createdAt).getTime() >= cutoff
  )

  const pageViews = events.filter((e) => e.type === 'page_view')
  const projectViews = events.filter((e) => e.type === 'project_view')
  const contactSubmits = events.filter((e) => e.type === 'contact_submit')

  const uniqueVisitors = new Set(
    events.map((e) => e.visitorId).filter(Boolean)
  ).size

  const viewsByDay = new Map<string, number>()
  const contactsByDay = new Map<string, number>()

  for (const event of pageViews) {
    const day = event.createdAt.slice(0, 10)
    viewsByDay.set(day, (viewsByDay.get(day) ?? 0) + 1)
  }

  for (const event of contactSubmits) {
    const day = event.createdAt.slice(0, 10)
    contactsByDay.set(day, (contactsByDay.get(day) ?? 0) + 1)
  }

  const sortedDays = Array.from(
    new Set([...viewsByDay.keys(), ...contactsByDay.keys()])
  ).sort()

  const chartData = sortedDays.map((date) => ({
    date,
    views: viewsByDay.get(date) ?? 0,
    contacts: contactsByDay.get(date) ?? 0,
  }))

  const pathCounts = new Map<string, number>()
  for (const event of pageViews) {
    pathCounts.set(event.path, (pathCounts.get(event.path) ?? 0) + 1)
  }

  const topPages = Array.from(pathCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([path, count]) => ({ path, count }))

  const projectCounts = new Map<string, number>()
  for (const event of projectViews) {
    const slug = event.metadata?.slug ?? event.path
    projectCounts.set(slug, (projectCounts.get(slug) ?? 0) + 1)
  }

  const topProjects = Array.from(projectCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([slug, count]) => ({ slug, count }))

  const projectTypeCounts = new Map<string, number>()
  for (const event of contactSubmits) {
    const type = event.metadata?.projectType ?? 'unknown'
    projectTypeCounts.set(type, (projectTypeCounts.get(type) ?? 0) + 1)
  }

  const contactByType = Array.from(projectTypeCounts.entries()).map(
    ([type, count]) => ({ type, count })
  )

  const today = new Date().toISOString().slice(0, 10)
  const viewsToday = pageViews.filter((e) => e.createdAt.startsWith(today)).length

  return {
    totalViews: pageViews.length,
    viewsToday,
    uniqueVisitors,
    projectViews: projectViews.length,
    contactSubmits: contactSubmits.length,
    chartData,
    topPages,
    topProjects,
    contactByType,
  }
}
