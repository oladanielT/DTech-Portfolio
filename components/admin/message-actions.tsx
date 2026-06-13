'use client'

import { useRouter } from 'next/navigation'
import { Check, Trash2, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { markMessageReadAction, deleteMessageAction } from '@/app/actions/admin'

export function MessageActions({ id, read }: { id: string; read: boolean }) {
  const router = useRouter()

  async function toggleRead() {
    await markMessageReadAction(id, !read)
    toast.success(read ? 'Marked unread' : 'Marked read')
    router.refresh()
  }

  async function handleDelete() {
    if (!confirm('Delete this message?')) return
    await deleteMessageAction(id)
    toast.success('Message deleted')
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      <a
        href={`mailto:?body=Re: your inquiry`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-primary"
        title="Reply via email"
      >
        <Mail className="h-4 w-4" />
      </a>
      <button
        type="button"
        onClick={toggleRead}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-accent"
        title={read ? 'Mark unread' : 'Mark read'}
      >
        <Check className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={handleDelete}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}
