import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'primary',
}: {
  label: string
  value: string | number
  subtext?: string
  icon: LucideIcon
  accent?: 'primary' | 'accent'
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-card-foreground">
            {value}
          </p>
          {subtext && (
            <p className="mt-1 text-sm text-muted-foreground">{subtext}</p>
          )}
        </div>
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl',
            accent === 'primary' ? 'bg-primary/15 text-primary' : 'bg-accent/15 text-accent'
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
