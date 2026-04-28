"use client"

import { AppShell } from "@/components/layout/app-shell"
import { RecentActionsTable } from "@/components/dashboard/recent-actions-table"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { DASHBOARD_METRICS, RECENT_ACTIONS } from "@/lib/constants"

export default function DashboardPage() {
  return (
    <AppShell
      title="Dashboard"
      description="Monitor balances, APY, and active stablecoin strategies."
    >
      <div className="space-y-4">
        <SummaryCards metrics={DASHBOARD_METRICS} />
        <RecentActionsTable actions={RECENT_ACTIONS} />
      </div>
    </AppShell>
  )
}
