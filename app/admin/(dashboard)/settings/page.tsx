'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { saveSettingsAction } from '@/app/actions/admin'
import { socialIconOptions } from '@/lib/icons'
import type { SiteSettings } from '@/lib/types'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/admin/portfolio')
      .then((r) => r.json())
      .then((data) => setSettings(data.settings))
  }, [])

  if (!settings) {
    return <p className="text-muted-foreground">Loading...</p>
  }

  async function handleSave() {
    setLoading(true)
    try {
      await saveSettingsAction(settings)
      toast.success('Settings saved')
    } catch {
      toast.error('Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="eyebrow text-accent">SITE</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Name</Label>
              <Input
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="mt-1 border-white/15 bg-white/5"
              />
            </div>
            <div>
              <Label>Title</Label>
              <Input
                value={settings.title}
                onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                className="mt-1 border-white/15 bg-white/5"
              />
            </div>
          </div>
          <div>
            <Label>Tagline</Label>
            <Input
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="mt-1 border-white/15 bg-white/5"
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="mt-1 border-white/15 bg-white/5"
            />
          </div>
          <div>
            <Label>Profile Image URL</Label>
            <Input
              value={settings.profileImage}
              onChange={(e) => setSettings({ ...settings, profileImage: e.target.value })}
              className="mt-1 border-white/15 bg-white/5"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.available}
              onChange={(e) => setSettings({ ...settings, available: e.target.checked })}
            />
            Show as available for new projects
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={settings.aboutParagraphs.join('\n\n')}
            onChange={(e) =>
              setSettings({
                ...settings,
                aboutParagraphs: e.target.value.split('\n\n').filter(Boolean),
              })
            }
            className="border-white/15 bg-white/5"
            rows={6}
            placeholder="Separate paragraphs with a blank line"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {settings.stats.map((stat, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-3">
              <Input
                type="number"
                value={stat.value}
                onChange={(e) => {
                  const stats = [...settings.stats]
                  stats[i] = { ...stat, value: Number(e.target.value) }
                  setSettings({ ...settings, stats })
                }}
                className="border-white/15 bg-white/5"
                placeholder="Value"
              />
              <Input
                value={stat.suffix}
                onChange={(e) => {
                  const stats = [...settings.stats]
                  stats[i] = { ...stat, suffix: e.target.value }
                  setSettings({ ...settings, stats })
                }}
                className="border-white/15 bg-white/5"
                placeholder="Suffix (+, %)"
              />
              <Input
                value={stat.label}
                onChange={(e) => {
                  const stats = [...settings.stats]
                  stats[i] = { ...stat, label: e.target.value }
                  setSettings({ ...settings, stats })
                }}
                className="border-white/15 bg-white/5"
                placeholder="Label"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {settings.socials.map((social, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-3">
              <Input
                value={social.label}
                onChange={(e) => {
                  const socials = [...settings.socials]
                  socials[i] = { ...social, label: e.target.value }
                  setSettings({ ...settings, socials })
                }}
                className="border-white/15 bg-white/5"
                placeholder="Label"
              />
              <Select
                value={social.icon}
                onValueChange={(v) => {
                  const socials = [...settings.socials]
                  socials[i] = { ...social, icon: v }
                  setSettings({ ...settings, socials })
                }}
              >
                <SelectTrigger className="border-white/15 bg-white/5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {socialIconOptions.map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      {icon}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                value={social.href}
                onChange={(e) => {
                  const socials = [...settings.socials]
                  socials[i] = { ...social, href: e.target.value }
                  setSettings({ ...settings, socials })
                }}
                className="border-white/15 bg-white/5"
                placeholder="URL"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <button
        type="button"
        onClick={handleSave}
        disabled={loading}
        className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
      >
        {loading ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  )
}
