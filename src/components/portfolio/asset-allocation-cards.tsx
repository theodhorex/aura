"use client"

import { motion } from "framer-motion"
import type { AssetAllocation } from "@/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface AssetAllocationCardsProps {
  allocations: AssetAllocation[]
}

export function AssetAllocationCards({ allocations }: AssetAllocationCardsProps) {
  return (
    <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
      <CardHeader>
        <CardTitle>Asset Allocation</CardTitle>
        <CardDescription>Current distribution across your stablecoin basket.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {allocations.map((asset, index) => (
          <motion.div
            key={asset.asset}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + index * 0.06, duration: 0.25 }}
            className="rounded-xl border border-border/70 bg-background/70 p-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{asset.asset}</p>
                <p className="text-sm text-muted-foreground">{asset.amount}</p>
              </div>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {asset.apy} APY
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                style={{ width: `${asset.allocation}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {asset.allocation}% of portfolio
            </p>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  )
}
