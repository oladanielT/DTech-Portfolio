import Link from 'next/link'
import {
  Eye,
  Users,
  FolderKanban,
  Mail,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react'
import { getAnalyticsSummary } from '@/lib/analytics'
import { getPortfolioData, getContactMessages, getUnreadMessageCount } from '@/lib/store'
import { StatCard } from '@/components/admin/stat-card'
import { ViewsChart, ContactTypeChart } from '@/components/admin/analytics-charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function AdminDashboardPage() {
  const [analytics, portfolio, messages, unread] = await Promise.all([
    getAnalyticsSummary(30),
    getPortfolioData(),
    getContactMessages(),
    getUnreadMessageCount(),
  ])

  const recentMessages = messages.slice(0, 5)
  const publishedProjects = portfolio.projects.filter((p) => p.published !== false)

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-accent">OVERVIEW</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Analytics and portfolio performance for the last 30 days.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Page Views"
          value={analytics.totalViews}
          subtext={`${analytics.viewsToday} today`}
          icon={Eye}
        />
        <StatCard
          label="Unique Visitors"
          value={analytics.uniqueVisitors}
          subtext="Approx. via browser ID"
          icon={Users}
          accent="accent"
        />
        <StatCard
          label="Project Views"
          value={analytics.projectViews}
          subtext={`${publishedProjects.length} published`}
          icon={FolderKanban}
        />
        <StatCard
          label="Contact Leads"
          value={analytics.contactSubmits}
          subtext={`${unread} unread`}
          icon={Mail}
          accent="accent"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Traffic Overview</CardTitle>
                <p className="text-sm text-muted-foreground">Views and contact submissions</p>
              </div>
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <ViewsChart data={analytics.chartData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leads by Type</CardTitle>
            <p className="text-sm text-muted-foreground">Contact form breakdown</p>
          </CardHeader>
          <CardContent>
            <ContactTypeChart data={analytics.contactByType} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Pages</CardTitle>
              <Badge variant="outline">{analytics.topPages.length} tracked</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {analytics.topPages.length === 0 ? (
              <p className="text-sm text-muted-foreground">No page views recorded yet.</p>
            ) : (
              <ul className="space-y-3">
                {analytics.topPages.map((page) => (
                  <li
                    key={page.path}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                  >
                    <span className="truncate font-mono text-sm text-foreground">
                      {page.path}
                    </span>
                    <span className="font-mono text-sm text-accent">{page.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Projects</CardTitle>
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                Manage
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {analytics.topProjects.length === 0 ? (
              <p className="text-sm text-muted-foreground">No project views yet.</p>
            ) : (
              <ul className="space-y-3">
                {analytics.topProjects.map((project) => {
                  const title =
                    portfolio.projects.find((p) => p.slug === project.slug)?.title ??
                    project.slug
                  return (
                    <li
                      key={project.slug}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                    >
                      <span className="truncate text-sm text-foreground">{title}</span>
                      <span className="font-mono text-sm text-accent">{project.count}</span>
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Messages</CardTitle>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {recentMessages.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No messages yet. They&apos;ll appear when visitors use the contact form.
            </p>
          ) : (
            <ul className="divide-y divide-white/5">
              {recentMessages.map((msg) => (
                <li key={msg.id} className="flex items-start justify-between gap-4 py-4 first:pt-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{msg.name}</p>
                      {!msg.read && <Badge variant="accent">New</Badge>}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">{msg.email}</p>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {msg.message}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
