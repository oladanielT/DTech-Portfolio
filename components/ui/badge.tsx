import { cn } from '@/lib/utils'

export function Badge({
  className,
  variant = 'default',
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'accent' | 'outline' | 'muted'
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs font-medium',
        variant === 'default' && 'bg-primary/15 text-primary',
        variant === 'accent' && 'bg-accent/15 text-accent',
        variant === 'outline' && 'border border-white/15 text-muted-foreground',
        variant === 'muted' && 'bg-white/5 text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
