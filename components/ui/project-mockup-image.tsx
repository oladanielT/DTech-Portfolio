import Image from 'next/image'
import { resolveProjectImage } from '@/lib/project-images'
import { cn } from '@/lib/utils'

interface ProjectMockupImageProps {
  slug: string
  src?: string
  alt: string
  priority?: boolean
  className?: string
  framed?: boolean
}

export function ProjectMockupImage({
  slug,
  src,
  alt,
  priority,
  className,
  framed = true,
}: ProjectMockupImageProps) {
  const imageSrc = resolveProjectImage(slug, src)

  if (!framed) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <Image
          src={imageSrc}
          alt={alt}
          fill
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-[#12101f] shadow-[0_20px_50px_rgba(0,0,0,0.35)]',
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0a0a0f]/80 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted-foreground">
          {slug}.app
        </span>
      </div>
      <div className="relative aspect-video w-full">
        <Image
          src={imageSrc}
          alt={alt}
          fill
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  )
}
