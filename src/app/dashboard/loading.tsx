import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#030712] px-2 py-3 sm:px-4 sm:py-6">
      <div className="mx-auto w-full max-w-[430px] space-y-4 rounded-[2rem] border border-emerald-400/10 p-4 sm:p-5">
        <Skeleton className="h-14 rounded-2xl bg-slate-800/70" />
        <Skeleton className="h-24 rounded-3xl bg-slate-800/70" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-24 rounded-3xl bg-slate-800/70" />
          <Skeleton className="h-24 rounded-3xl bg-slate-800/70" />
        </div>
        <Skeleton className="h-20 rounded-3xl bg-slate-800/70" />
        <Skeleton className="h-64 rounded-3xl bg-slate-800/70" />
        <Skeleton className="h-20 rounded-3xl bg-slate-800/70" />
        <Skeleton className="h-52 rounded-3xl bg-slate-800/70" />
        <Skeleton className="h-16 rounded-3xl bg-slate-800/70" />
      </div>
    </div>
  )
}
