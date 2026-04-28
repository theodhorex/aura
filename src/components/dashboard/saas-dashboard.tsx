import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  BellIcon,
  BotIcon,
  CircleAlertIcon,
  CompassIcon,
  CpuIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  Wallet2Icon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const topStats = [
  {
    title: "Total Balance",
    value: "$184,221.60",
    delta: "+6.2% vs last month",
    positive: true,
    icon: Wallet2Icon,
  },
  {
    title: "Monthly Yield",
    value: "$4,918.47",
    delta: "+$612.11 this cycle",
    positive: true,
    icon: TrendingUpIcon,
  },
  {
    title: "Risk Score",
    value: "38 / 100",
    delta: "Low-to-moderate, policy compliant",
    positive: false,
    icon: ShieldCheckIcon,
  },
]

const portfolioAllocation = [
  { label: "cUSD", percent: 34, apy: "11.7%", color: "bg-emerald-400" },
  { label: "USDC", percent: 30, apy: "9.8%", color: "bg-emerald-300/80" },
  { label: "cEUR", percent: 18, apy: "8.2%", color: "bg-teal-300/80" },
  { label: "Reserve", percent: 18, apy: "4.1%", color: "bg-slate-500" },
]

const activeStrategies = [
  {
    strategy: "USDC Lending Core",
    protocol: "Euler",
    allocation: "30%",
    apy: "8.9%",
    status: "Running",
  },
  {
    strategy: "cUSD Optimizer",
    protocol: "Morpho",
    allocation: "34%",
    apy: "11.7%",
    status: "Running",
  },
  {
    strategy: "Delta Guard",
    protocol: "Aave",
    allocation: "18%",
    apy: "6.3%",
    status: "Monitoring",
  },
  {
    strategy: "Auto Rebalance",
    protocol: "AURA Agent",
    allocation: "18%",
    apy: "4.1%",
    status: "Protected",
  },
]

const recommendations = [
  {
    title: "Move 7% from Reserve to cUSD Optimizer",
    description: "Projected monthly yield increases by +1.2% with risk score remaining below 42.",
    impact: "+$548 / month",
  },
  {
    title: "Enable adaptive gas routing",
    description: "Cuts execution costs during network spikes and improves realized APY by ~0.4%.",
    impact: "+0.4% realized APY",
  },
]

const transactions = [
  { id: "tx-901", type: "Deposit", token: "USDC", amount: "$12,000", time: "11 min ago" },
  { id: "tx-902", type: "Rebalance", token: "cUSD", amount: "$4,250", time: "42 min ago" },
  { id: "tx-903", type: "Yield Claim", token: "USDC", amount: "$548", time: "3h ago" },
  { id: "tx-904", type: "Withdraw", token: "cEUR", amount: "$1,620", time: "6h ago" },
]

const opportunities = [
  {
    name: "Euler USDC Prime Vault",
    delta: "+1.3% APY",
    note: "Lower utilization and safer LTV corridor",
  },
  {
    name: "Morpho Stable Loop",
    delta: "+0.9% APY",
    note: "Maintains current risk envelope",
  },
]

const notifications = [
  {
    title: "Agent executed rebalance",
    detail: "Moved 6% from reserve into USDC Lending Core.",
    time: "3h ago",
  },
  {
    title: "Risk threshold warning",
    detail: "Morpho concentration reached 35%.",
    time: "5h ago",
  },
  {
    title: "Yield cycle summary ready",
    detail: "Monthly report available for export.",
    time: "Today",
  },
]

function StatCard({
  title,
  value,
  delta,
  positive,
  icon: Icon,
}: (typeof topStats)[number]) {
  return (
    <Card className="rounded-2xl border-border/70 bg-card/80 shadow-[0_20px_40px_-35px_rgba(16,185,129,0.5)]">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm">{title}</CardDescription>
          <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
            <Icon className="size-4" />
          </div>
        </div>
        <CardTitle className="text-2xl font-semibold tracking-tight">{value}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={cn("text-sm", positive ? "text-emerald-400" : "text-slate-400")}>{delta}</p>
      </CardContent>
    </Card>
  )
}

export function SaasDashboard() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border/70 bg-gradient-to-r from-card via-card to-emerald-950/20 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              AURA Yield Control Center
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              AI-native stablecoin optimization for Celo MiniPay users.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="rounded-full border border-emerald-500/40 bg-emerald-500/20 text-emerald-200">
              <CpuIcon className="mr-1 size-3.5" />
              Agent Live
            </Badge>
            <Button size="sm" className="rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400">
              Optimize Now
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {topStats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <Card className="rounded-2xl border-border/70 bg-card/95">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUpIcon className="size-4 text-emerald-400" />
                  Active Strategies
                </CardTitle>
                <CardDescription>Live strategy allocations and projected APY.</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl border-slate-700 text-slate-200">
                View all
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Strategy</TableHead>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Allocation</TableHead>
                    <TableHead>APY</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeStrategies.map((strategy) => (
                    <TableRow key={strategy.strategy}>
                      <TableCell className="font-medium">{strategy.strategy}</TableCell>
                      <TableCell>{strategy.protocol}</TableCell>
                      <TableCell>{strategy.allocation}</TableCell>
                      <TableCell className="text-emerald-400">{strategy.apy}</TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant="outline"
                          className={cn(
                            "rounded-full",
                            strategy.status === "Running" &&
                              "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                          )}
                        >
                          {strategy.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-2xl border-border/70 bg-card/95 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CompassIcon className="size-4 text-teal-300" />
                  Portfolio Allocation
                </CardTitle>
                <CardDescription>Current distribution by stablecoin bucket and APY.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {portfolioAllocation.map((slice) => (
                  <div key={slice.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <p className="font-medium text-slate-200">{slice.label}</p>
                      <p className="text-slate-400">
                        <span className="text-emerald-300">{slice.apy}</span> · {slice.percent}%
                      </p>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className={cn("h-full rounded-full", slice.color)} style={{ width: `${slice.percent}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border/70 bg-card/95">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SparklesIcon className="size-4 text-emerald-400" />
                  AI Recommendations
                </CardTitle>
                <CardDescription>Actionable moves generated by AURA agent.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendations.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border/80 bg-muted/30 p-3"
                  >
                    <p className="text-sm font-medium text-slate-100">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                    <p className="mt-2 text-xs font-medium text-emerald-300">{item.impact}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-2xl border-border/70 bg-card/95">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Portfolio activity from AURA and wallet actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between rounded-xl border border-border/80 bg-muted/25 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/15">
                      {tx.type === "Withdraw" ? (
                        <ArrowDownLeftIcon className="size-4 text-rose-300" />
                      ) : (
                        <ArrowUpRightIcon className="size-4 text-emerald-300" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{tx.type}</p>
                      <p className="text-xs text-slate-400">{tx.token}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{tx.amount}</p>
                    <p className="text-xs text-slate-400">{tx.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="rounded-2xl border-border/70 bg-card/95">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BotIcon className="size-4 text-emerald-400" />
                Agent Status
              </CardTitle>
              <CardDescription>AURA automation health and activity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 px-3 py-2">
                <span className="text-sm text-emerald-200">Operational</span>
                <Badge className="rounded-full bg-emerald-500 text-emerald-50">Active</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Policy confidence</span>
                  <span>96%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700">
                  <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
                </div>
              </div>
              <div className="space-y-1 text-xs text-slate-400">
                <p className="flex items-center gap-1">
                  <CircleAlertIcon className="size-3.5 text-amber-300" />
                  1 strategy approaching concentration threshold
                </p>
                <p>Last rebalance: 3 hours ago</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/70 bg-card/95">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CompassIcon className="size-4 text-teal-300" />
                Best New Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {opportunities.map((opportunity) => (
                <div
                  key={opportunity.name}
                  className="rounded-xl border border-border/80 bg-muted/25 p-3"
                >
                  <p className="text-sm font-medium">{opportunity.name}</p>
                  <p className="text-xs text-emerald-300">{opportunity.delta}</p>
                  <p className="mt-1 text-xs text-slate-400">{opportunity.note}</p>
                </div>
              ))}
              <Button className="w-full rounded-xl" variant="outline">
                View Opportunity Feed
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/70 bg-card/95">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BellIcon className="size-4 text-slate-200" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {notifications.map((item) => (
                <div key={item.title} className="rounded-xl border border-border/80 bg-muted/20 p-3">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                  <p className="mt-2 text-xs text-slate-500">{item.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  )
}
