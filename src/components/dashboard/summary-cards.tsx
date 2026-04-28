"use client"

import { motion } from "framer-motion"
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  MinusIcon,
} from "lucide-react"
import type { DashboardMetric } from "@/lib/constants"
import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface SummaryCardsProps {
  metrics: DashboardMetric[]
}

function TrendIcon({ trend }: Pick<DashboardMetric, "trend">) {
  if (trend === "up") return <ArrowUpRightIcon className="size-4" />
  if (trend === "down") return <ArrowDownRightIcon className="size-4" />
  return <MinusIcon className="size-4" />
}

export function SummaryCards({ metrics }: SummaryCardsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 + index * 0.08, duration: 0.3 }}
        >
          <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
              <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/10 text-primary">
                <metric.icon className="size-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">{metric.value}</p>
              <CardDescription
                className={cn(
                  "mt-2 inline-flex items-center gap-1 text-xs font-medium",
                  metric.trend === "up" && "text-emerald-600 dark:text-emerald-400",
                  metric.trend === "down" && "text-red-600 dark:text-red-400",
                  metric.trend === "neutral" && "text-muted-foreground"
                )}
              >
                <TrendIcon trend={metric.trend} />
                {metric.change}
              </CardDescription>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </section>
  )
}
