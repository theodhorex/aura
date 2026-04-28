"use client"

import {
  ASSET_ALLOCATIONS,
  PORTFOLIO_PROFIT_LOSS,
  STRATEGY_ITEMS,
} from "@/lib/constants"
import { AppShell } from "@/components/layout/app-shell"
import { AssetAllocationCards } from "@/components/portfolio/asset-allocation-cards"
import { ProfitLossCard } from "@/components/portfolio/profit-loss-card"
import { StrategyList } from "@/components/portfolio/strategy-list"

export default function PortfolioPage() {
  return (
    <AppShell
      title="Portfolio"
      description="Track allocation, strategy performance, and portfolio profitability."
    >
      <div className="space-y-4">
        <ProfitLossCard profitLoss={PORTFOLIO_PROFIT_LOSS} />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <StrategyList strategies={STRATEGY_ITEMS} />
          <AssetAllocationCards allocations={ASSET_ALLOCATIONS} />
        </div>
      </div>
    </AppShell>
  )
}
