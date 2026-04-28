import { AppShell } from "@/components/layout/app-shell"
import { Skeleton } from "@/components/ui/skeleton"

export default function ChatLoading() {
  return (
    <AppShell title="AI Chat" description="Loading assistant workspace...">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Skeleton className="h-[580px] rounded-2xl" />
        <Skeleton className="h-[260px] rounded-2xl" />
      </div>
    </AppShell>
  )
}
