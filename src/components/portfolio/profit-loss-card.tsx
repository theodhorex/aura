import type { PortfolioProfitLoss } from "@/types"
import { ArrowUpRightIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProfitLossCardProps {
  profitLoss: PortfolioProfitLoss
}

export function ProfitLossCard({ profitLoss }: ProfitLossCardProps) {
  return (
    <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
      <CardHeader>
        <CardTitle>Profit / Loss</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-background/70 p-3">
          <p className="text-sm text-muted-foreground">24h</p>
          <p className="mt-1 inline-flex items-center gap-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRightIcon className="size-4" />
            {profitLoss.daily}
          </p>
        </div>
        <div className="rounded-xl border border-border/70 bg-background/70 p-3">
          <p className="text-sm text-muted-foreground">7d</p>
          <p className="mt-1 inline-flex items-center gap-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRightIcon className="size-4" />
            {profitLoss.weekly}
          </p>
        </div>
        <div className="rounded-xl border border-border/70 bg-background/70 p-3">
          <p className="text-sm text-muted-foreground">30d</p>
          <p className="mt-1 inline-flex items-center gap-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRightIcon className="size-4" />
            {profitLoss.monthly}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
