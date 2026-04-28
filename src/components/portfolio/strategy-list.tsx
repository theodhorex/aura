import type { StrategyItem } from "@/types"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface StrategyListProps {
  strategies: StrategyItem[]
}

const riskBadgeVariant: Record<
  StrategyItem["risk"],
  "default" | "secondary" | "outline"
> = {
  Low: "default",
  Medium: "secondary",
  High: "outline",
}

export function StrategyList({ strategies }: StrategyListProps) {
  return (
    <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
      <CardHeader>
        <CardTitle>Strategy List</CardTitle>
        <CardDescription>Mock strategy setup ready for protocol integration.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {strategies.map((strategy) => (
          <div
            key={strategy.id}
            className="rounded-xl border border-border/70 bg-background/70 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">{strategy.name}</p>
                <p className="text-sm text-muted-foreground">
                  {strategy.protocol} · {strategy.allocation} allocation
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={riskBadgeVariant[strategy.risk]}>{strategy.risk} Risk</Badge>
                <Badge variant="outline">{strategy.status}</Badge>
              </div>
            </div>
            <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400">
              Est. APY: {strategy.apy}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
