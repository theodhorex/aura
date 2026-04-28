export type ThemePreference = "light" | "dark" | "system"
export type WalletAddress = `0x${string}`
export type ChatRole = "user" | "assistant"
export type TrendDirection = "up" | "down" | "neutral"
export type ActionStatus = "Completed" | "Pending" | "Queued"
export type StrategyRisk = "Low" | "Medium" | "High"

export interface FeatureCard {
  title: string
  description: string
}

export interface SummaryMetric {
  label: string
  value: string
  change: string
  trend: TrendDirection
}

export interface RecentAction {
  id: string
  action: string
  protocol: string
  amount: string
  status: ActionStatus
  time: string
}

export interface AssetAllocation {
  asset: string
  amount: string
  allocation: number
  apy: string
}

export interface StrategyItem {
  id: string
  name: string
  protocol: string
  risk: StrategyRisk
  allocation: string
  apy: string
  status: string
}

export interface PortfolioProfitLoss {
  daily: string
  weekly: string
  monthly: string
}

export interface PromptExample {
  id: string
  text: string
}

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  createdAt: string
}
