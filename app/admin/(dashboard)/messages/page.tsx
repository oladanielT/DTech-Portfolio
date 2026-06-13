import { getContactMessages } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageActions } from '@/components/admin/message-actions'

export default async function AdminMessagesPage() {
  const messages = await getContactMessages()

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-accent">INBOX</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Contact form submissions from your portfolio.
        </p>
      </div>

      {messages.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No messages yet. They&apos;ll appear here when visitors submit the contact form.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <Card key={msg.id} className={!msg.read ? 'border-accent/30' : undefined}>
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading font-semibold text-foreground">
                        {msg.name}
                      </h3>
                      {!msg.read && <Badge variant="accent">New</Badge>}
                      <Badge variant="outline">{msg.projectType}</Badge>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {msg.email}
                      {msg.budget ? ` · Budget: ${msg.budget}` : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {msg.message}
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <MessageActions id={msg.id} read={msg.read} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
