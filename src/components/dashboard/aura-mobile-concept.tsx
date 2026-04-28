"use client"

import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  BotIcon,
  Clock3Icon,
  HistoryIcon,
  HouseIcon,
  LandmarkIcon,
  PieChartIcon,
  SparklesIcon,
  UserRoundIcon,
  Wallet2Icon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const strategies = [
  { name: "cUSD Prime Vault", amount: "$4,820.44", apy: "11.7% APY", status: "Running", icon: LandmarkIcon },
  { name: "USDC Core Yield", amount: "$3,104.20", apy: "9.8% APY", status: "Running", icon: Wallet2Icon },
  { name: "Reserve Shield", amount: "$1,421.18", apy: "4.1% APY", status: "Protected", icon: SparklesIcon },
]

const activities = [
  { title: "Rebalanced into cUSD Prime Vault", time: "12 min ago", amount: "+$1,200" },
  { title: "Yield auto-claimed", time: "2h ago", amount: "+$84.42" },
  { title: "USDC deposit confirmed", time: "Yesterday", amount: "+$500" },
]

const navItems = [
  { label: "Home", icon: HouseIcon, active: true },
  { label: "Portfolio", icon: PieChartIcon, active: false },
  { label: "Agent", icon: BotIcon, active: false },
  { label: "History", icon: HistoryIcon, active: false },
  { label: "Profile", icon: UserRoundIcon, active: false },
]

function shellCard(className?: string) {
  return cn(
    "rounded-3xl border border-emerald-400/10 bg-gradient-to-br from-slate-950/95 via-slate-950/90 to-emerald-950/20 shadow-[0_24px_50px_-32px_rgba(16,185,129,0.55)]",
    className
  )
}

function MetricCard({
  title,
  value,
  hint,
}: {
  title: string
  value: string
  hint: string
}) {
  return (
    <Card className={shellCard()}>
      <CardContent className="space-y-1 px-4 py-4">
        <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">{title}</p>
        <p className="text-2xl font-semibold tracking-tight text-white">{value}</p>
        <p className="text-xs text-emerald-300">{hint}</p>
      </CardContent>
    </Card>
  )
}

export function AuraMobileConcept() {
  return (
    <div className="min-h-screen bg-[#030712] px-2 py-3 text-slate-100 sm:px-4 sm:py-6">
      <div className="mx-auto flex min-h-[92vh] w-full max-w-[430px] flex-col rounded-[2rem] border border-emerald-400/10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.16),transparent_38%),#030712] p-4 shadow-[0_35px_80px_-45px_rgba(0,0,0,0.95)] sm:p-5">
        <header className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-500 text-sm font-bold text-slate-950">
              A
            </div>
            <div>
              <p className="text-sm text-slate-400">Good morning</p>
              <h1 className="text-lg font-semibold tracking-tight text-white">AURA</h1>
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-right">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Wallet Balance</p>
            <p className="text-sm font-semibold text-emerald-200">$9,345.82</p>
          </div>
        </header>

        <main className="space-y-4 pb-24">
          <MetricCard
            title="Total Managed Balance"
            value="$9,845.82"
            hint="+5.4% this month"
          />

          <div className="grid grid-cols-2 gap-3">
            <MetricCard title="Yield This Month" value="$482.14" hint="On track for +$620" />
            <Card className={shellCard()}>
              <CardContent className="space-y-2 px-4 py-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                    Agent Status
                  </p>
                  <Badge className="rounded-full bg-emerald-500 text-[10px] text-slate-950">Active</Badge>
                </div>
                <p className="text-base font-semibold text-white">Optimizing 24/7</p>
                <p className="text-xs text-slate-400">Last rebalance 12 min ago</p>
              </CardContent>
            </Card>
          </div>

          <section className={cn(shellCard(), "p-3")}>
            <p className="px-1 pb-3 text-sm font-medium text-slate-200">Quick Actions</p>
            <div className="grid grid-cols-3 gap-2">
              <Button className="h-12 rounded-2xl bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                Deposit
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl border-slate-700 bg-slate-900/40">
                Withdraw
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl border-emerald-500/40 bg-emerald-500/10 text-emerald-200">
                Optimize
              </Button>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-medium text-slate-200">Strategies</h2>
              <button className="text-xs font-medium text-emerald-300">View all</button>
            </div>
            {strategies.map((strategy) => (
              <Card key={strategy.name} className={shellCard()}>
                <CardContent className="px-4 py-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                        <strategy.icon className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{strategy.name}</p>
                        <p className="text-xs text-slate-400">{strategy.apy}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="rounded-full border-emerald-500/40 text-emerald-300">
                      {strategy.status}
                    </Badge>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <p className="text-slate-400">Allocated</p>
                    <p className="font-semibold text-slate-100">{strategy.amount}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>

          <Card className={shellCard("border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 to-emerald-950/20")}>
            <CardContent className="flex items-center justify-between gap-3 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-white">AURA found +1.2% better yield</p>
                <p className="mt-1 text-xs text-slate-300">Suggested move: 8% into cUSD Prime Vault</p>
              </div>
              <Button size="icon" className="size-10 rounded-full bg-emerald-500 text-slate-950 hover:bg-emerald-400">
                <ArrowUpRightIcon className="size-4" />
              </Button>
            </CardContent>
          </Card>

          <section className="space-y-3">
            <h2 className="px-1 text-sm font-medium text-slate-200">Recent Activity</h2>
            <Card className={shellCard()}>
              <CardContent className="divide-y divide-slate-800 px-4 py-1">
                {activities.map((activity) => (
                  <div key={activity.title} className="flex items-center justify-between py-3">
                    <div className="flex items-start gap-2">
                      <Clock3Icon className="mt-0.5 size-4 text-slate-500" />
                      <div>
                        <p className="text-sm text-slate-100">{activity.title}</p>
                        <p className="text-xs text-slate-500">{activity.time}</p>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-emerald-300">{activity.amount}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </main>

        <nav className="sticky bottom-0 mt-auto rounded-3xl border border-emerald-400/10 bg-slate-950/90 p-2 backdrop-blur">
          <ul className="grid grid-cols-5 gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <button className="flex w-full flex-col items-center gap-1 rounded-2xl py-2">
                  <item.icon className={cn("size-4", item.active ? "text-emerald-300" : "text-slate-500")} />
                  <span className={cn("text-[11px]", item.active ? "text-emerald-300" : "text-slate-500")}>
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
