'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { saveSkillsAction } from '@/app/actions/admin'
import type { SkillCategory, RadarPoint } from '@/lib/types'

export default function AdminSkillsPage() {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([])
  const [methodologies, setMethodologies] = useState('')
  const [radarData, setRadarData] = useState<RadarPoint[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/admin/portfolio')
      .then((r) => r.json())
      .then((data) => {
        setSkillCategories(data.skillCategories ?? [])
        setMethodologies((data.methodologies ?? []).join(', '))
        setRadarData(data.radarData ?? [])
      })
  }, [])

  function updateSkill(catIdx: number, skillIdx: number, field: 'name' | 'level', value: string) {
    setSkillCategories((cats) =>
      cats.map((cat, ci) =>
        ci === catIdx
          ? {
              ...cat,
              skills: cat.skills.map((s, si) =>
                si === skillIdx
                  ? { ...s, [field]: field === 'level' ? Number(value) : value }
                  : s
              ),
            }
          : cat
      )
    )
  }

  async function handleSave() {
    setLoading(true)
    try {
      await saveSkillsAction(
        skillCategories,
        methodologies.split(',').map((m) => m.trim()).filter(Boolean),
        radarData
      )
      toast.success('Skills updated')
    } catch {
      toast.error('Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="eyebrow text-accent">TECH STACK</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">Skills</h1>
      </div>

      {skillCategories.map((cat, catIdx) => (
        <Card key={cat.category}>
          <CardHeader>
            <CardTitle>{cat.category}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cat.skills.map((skill, skillIdx) => (
              <div key={skillIdx} className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label>Skill</Label>
                  <Input
                    value={skill.name}
                    onChange={(e) => updateSkill(catIdx, skillIdx, 'name', e.target.value)}
                    className="mt-1 border-white/15 bg-white/5"
                  />
                </div>
                <div>
                  <Label>Level (%)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={skill.level}
                    onChange={(e) => updateSkill(catIdx, skillIdx, 'level', e.target.value)}
                    className="mt-1 border-white/15 bg-white/5"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle>Radar Chart</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {radarData.map((point, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              <Input
                value={point.axis}
                onChange={(e) =>
                  setRadarData((d) =>
                    d.map((p, idx) => (idx === i ? { ...p, axis: e.target.value } : p))
                  )
                }
                className="border-white/15 bg-white/5"
              />
              <Input
                type="number"
                min={0}
                max={100}
                value={point.value}
                onChange={(e) =>
                  setRadarData((d) =>
                    d.map((p, idx) => (idx === i ? { ...p, value: Number(e.target.value) } : p))
                  )
                }
                className="border-white/15 bg-white/5"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Methodologies</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            value={methodologies}
            onChange={(e) => setMethodologies(e.target.value)}
            className="border-white/15 bg-white/5"
            placeholder="Agile, Scrum, Kanban"
          />
          <p className="mt-2 text-xs text-muted-foreground">Comma-separated</p>
        </CardContent>
      </Card>

      <button
        type="button"
        onClick={handleSave}
        disabled={loading}
        className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-primary-foreground disabled:opacity-60"
      >
        {loading ? 'Saving...' : 'Save Skills'}
      </button>
    </div>
  )
}
