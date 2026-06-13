import { getUnreadMessageCount } from '@/lib/store'
import { AdminSidebar } from '@/components/admin/sidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const unreadCount = await getUnreadMessageCount()

  return (
    <div className="flex min-h-screen bg-[#0a0a0f] text-foreground">
      <AdminSidebar unreadCount={unreadCount} />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 overflow-auto p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
