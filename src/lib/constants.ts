import type { LucideIcon } from "lucide-react"
import {
  BotMessageSquareIcon,
  CompassIcon,
  Layers3Icon,
  LayoutDashboardIcon,
  MessageSquareIcon,
  PieChartIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  WalletCardsIcon,
} from "lucide-react"
import type {
  AssetAllocation,
  ChatMessage,
  FeatureCard,
  PortfolioProfitLoss,
  PromptExample,
  RecentAction,
  StrategyItem,
  SummaryMetric,
  WalletAddress,
} from "@/types"

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
}

export type LandingFeature = FeatureCard & {
  icon: LucideIcon
}

export type DashboardMetric = SummaryMetric & {
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { title: "Chat", href: "/chat", icon: MessageSquareIcon },
  { title: "Portfolio", href: "/portfolio", icon: PieChartIcon },
]

export const LANDING_FEATURES: LandingFeature[] = [
  {
    title: "AI Yield Discovery",
    description:
      "Find the best stablecoin opportunities across trusted DeFi protocols with one prompt.",
    icon: CompassIcon,
  },
  {
    title: "Risk-Aware Routing",
    description:
      "Allocate capital across low-volatility strategies based on your preferred risk profile.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Autonomous Optimization",
    description:
      "Keep your positions healthy with continuously evolving recommendations from AURA.",
    icon: SparklesIcon,
  },
]

export const DASHBOARD_METRICS: DashboardMetric[] = [
  {
    label: "Balance",
    value: "100.00 cUSD",
    change: "+2.4% this week",
    trend: "up",
    icon: WalletCardsIcon,
  },
  {
    label: "Estimated APY",
    value: "8.6%",
    change: "+0.8% from yesterday",
    trend: "up",
    icon: TrendingUpIcon,
  },
  {
    label: "Active Strategies",
    value: "3",
    change: "Low-risk profile",
    trend: "neutral",
    icon: Layers3Icon,
  },
]

export const RECENT_ACTIONS: RecentAction[] = [
  {
    id: "tx-001",
    action: "Deposited cUSD into Aave",
    protocol: "Aave",
    amount: "40 cUSD",
    status: "Completed",
    time: "2 min ago",
  },
  {
    id: "tx-002",
    action: "Rebalanced stable basket",
    protocol: "Curve",
    amount: "25 USDC",
    status: "Completed",
    time: "26 min ago",
  },
  {
    id: "tx-003",
    action: "Queued low-risk split",
    protocol: "Yearn",
    amount: "35 DAI",
    status: "Pending",
    time: "1h ago",
  },
  {
    id: "tx-004",
    action: "Refreshing APY routes",
    protocol: "AURA Agent",
    amount: "--",
    status: "Queued",
    time: "Just now",
  },
]

export const EXAMPLE_PROMPTS: PromptExample[] = [
  { id: "prompt-1", text: "Invest my 100 cUSD with low risk" },
  { id: "prompt-2", text: "Find the best yield for my USDC" },
  { id: "prompt-3", text: "Split my funds across safe strategies" },
]

export const MOCK_ASSISTANT_RESPONSES: string[] = [
  "AURA suggests splitting 100 cUSD into 60% Aave, 25% Curve stable pool, and 15% Yearn for a safer blended APY near 8.4%.",
  "For USDC, current low-risk routing is strongest on Aave with a conservative APY advantage over alternatives.",
  "I can keep this portfolio in low-risk mode and rebalance if APY on any protocol drops below your target.",
]

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "msg-init",
    role: "assistant",
    content:
      "Hi, I am AURA. Tell me your amount and risk preference, and I will suggest a stablecoin yield route.",
    createdAt: new Date().toISOString(),
  },
]

export const ASSET_ALLOCATIONS: AssetAllocation[] = [
  { asset: "cUSD", amount: "45.00", allocation: 45, apy: "7.9%" },
  { asset: "USDC", amount: "35.00", allocation: 35, apy: "8.8%" },
  { asset: "DAI", amount: "20.00", allocation: 20, apy: "6.9%" },
]

export const STRATEGY_ITEMS: StrategyItem[] = [
  {
    id: "strategy-1",
    name: "Stable Lending Core",
    protocol: "Aave",
    risk: "Low",
    allocation: "45%",
    apy: "8.1%",
    status: "Running",
  },
  {
    id: "strategy-2",
    name: "Curve Tri-Stable",
    protocol: "Curve",
    risk: "Low",
    allocation: "35%",
    apy: "7.4%",
    status: "Running",
  },
  {
    id: "strategy-3",
    name: "Yield Booster Vault",
    protocol: "Yearn",
    risk: "Medium",
    allocation: "20%",
    apy: "10.2%",
    status: "Monitoring",
  },
]

export const PORTFOLIO_PROFIT_LOSS: PortfolioProfitLoss = {
  daily: "+$1.82",
  weekly: "+$10.24",
  monthly: "+$42.90",
}

export const MOCK_CONNECTED_WALLET: WalletAddress =
  "0x8ba1f109551bD432803012645Ac136ddd64DBA72"

export const APP_NAME = "AURA"
export const APP_TAGLINE = "Autonomous Yield Routing Agent"
export const APP_DESCRIPTION =
  "AI-powered DeFi assistant for stablecoin yield optimization."

export const CHAT_PANEL_TITLE = "AURA Yield Assistant"
export const CHAT_PANEL_SUBTITLE =
  "Use natural language to explore low-risk strategy ideas."

export const MOCK_CHAT_SIDEBAR_CARD = {
  title: "Mock Assistant Response",
  body: "Current low-risk route: 60% Aave, 25% Curve, 15% Yearn. Estimated blended APY: 8.4%.",
  icon: BotMessageSquareIcon,
}
