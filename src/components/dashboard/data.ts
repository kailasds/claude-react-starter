import type { Category } from "@/components/patterns/category"
import type { Status } from "@/components/patterns/status-badge"

// Sample data for the demo dashboard. Every number here is fictional.

export type AgentId = "payables" | "receivables" | "spend" | "treasury" | "close"

export type Agent = {
  id: AgentId
  name: string
  purpose: string
  category: Category
  status: Status
  statusLabel: string
  autonomy: { label: string; level: 1 | 2 | 3 | 4 }
  tasksToday: number
  amountToday: string
  soloRate: number
}

export type Decision = {
  id: string
  title: string
  detail: string
  category: Category
  agent: AgentId
  /** "approve" rows get the one filled button; "review" rows get an outline button (design.md §4) */
  kind: "approve" | "review"
  amount: number
}

export type MoneyPoint = { date: string; paidOut: number; collected: number }

export type DashboardData = {
  org: { name: string; scope: string }
  user: { name: string; role: string; initials: string }
  summary: { tasksOvernight: number }
  stats: {
    cash: { value: number; delta: number; spark: number[] }
    handled: { value: number; soloShare: number; spark: number[] }
    waiting: { onHold: number; spark: number[] }
    timeSaved: { hours: number; deltaHours: number; spark: number[] }
  }
  money: Record<"7D" | "14D" | "30D", MoneyPoint[]>
  decisions: Decision[]
  agents: Agent[]
  autonomy: {
    dailyLimit: number
    perActionCap: number
    largestToday: number
    resetsIn: string
    used: { agent: AgentId; label: string; category: Category; amount: number }[]
  }
}

// Deterministic wave so the chart looks the same on every reload.
function series(days: number, end: Date): MoneyPoint[] {
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(end)
    d.setDate(end.getDate() - (days - 1 - i))
    const t = i / Math.max(days - 1, 1)
    const paidOut = 92_000 + 48_000 * Math.sin(t * 7.1 + 0.4) + 38_000 * t + 9_000 * Math.cos(i * 1.7)
    const collected = 84_000 + 30_000 * Math.sin(t * 6.3 + 1.2) + 22_000 * t + 7_000 * Math.sin(i * 2.3)
    return {
      date: d.toISOString().slice(0, 10),
      paidOut: Math.round(Math.max(paidOut, 12_000)),
      collected: Math.round(Math.max(collected, 10_000)),
    }
  })
}

const today = new Date(2026, 9, 7) // Wed, Oct 7 2026

export const sampleData: DashboardData = {
  org: { name: "Fernwood Labs", scope: "US + UK · 2 entities" },
  user: { name: "Maya Okafor", role: "CFO · Admin", initials: "MO" },
  summary: { tasksOvernight: 142 },
  stats: {
    cash: { value: 4_820_000, delta: 2.1, spark: [38, 52, 30, 46, 58, 44, 66, 55, 72, 70, 80, 88] },
    handled: { value: 142, soloShare: 96, spark: [30, 48, 40, 62, 45, 70, 58, 66, 74, 60, 82, 90] },
    waiting: { onHold: 183_200, spark: [50, 34, 62, 44, 70, 38, 58, 76, 48, 66, 84, 72] },
    timeSaved: { hours: 31.5, deltaHours: 4.2, spark: [28, 44, 36, 58, 40, 64, 52, 70, 60, 76, 68, 90] },
  },
  money: { "7D": series(7, today), "14D": series(14, today), "30D": series(30, today) },
  decisions: [
    {
      id: "d1",
      title: "Move $120,000 to Reserve",
      detail: "Before Friday payroll · asks first over $100k",
      category: "green",
      agent: "treasury",
      kind: "approve",
      amount: 120_000,
    },
    {
      id: "d2",
      title: "Release $48,200 to Northwind",
      detail: "Held · bank details changed 2 days ago",
      category: "blue",
      agent: "payables",
      kind: "review",
      amount: 48_200,
    },
    {
      id: "d3",
      title: "Raise Ads card limit to $15k",
      detail: "Requested by Elena Ruiz · 2h ago",
      category: "amber",
      agent: "spend",
      kind: "approve",
      amount: 15_000,
    },
  ],
  agents: [
    {
      id: "payables",
      name: "Payables",
      purpose: "Vendors paid on time",
      category: "blue",
      status: "working",
      statusLabel: "Working",
      autonomy: { label: "Acts within policy", level: 4 },
      tasksToday: 61,
      amountToday: "$96.3k out",
      soloRate: 97,
    },
    {
      id: "receivables",
      name: "Receivables",
      purpose: "Cash in within terms",
      category: "purple",
      status: "working",
      statusLabel: "Working",
      autonomy: { label: "Acts within policy", level: 4 },
      tasksToday: 44,
      amountToday: "$48.9k in",
      soloRate: 94,
    },
    {
      id: "spend",
      name: "Spend",
      purpose: "Every charge receipted",
      category: "amber",
      status: "idle",
      statusLabel: "Idle · 12 PM",
      autonomy: { label: "Suggests only", level: 2 },
      tasksToday: 22,
      amountToday: "$38.1k",
      soloRate: 91,
    },
    {
      id: "treasury",
      name: "Treasury",
      purpose: "9 months runway",
      category: "green",
      status: "attention",
      statusLabel: "Needs you",
      autonomy: { label: "Asks first", level: 3 },
      tasksToday: 6,
      amountToday: "$48.0k",
      soloRate: 83,
    },
    {
      id: "close",
      name: "Close",
      purpose: "Books closed by day 3",
      category: "pink",
      status: "paused",
      statusLabel: "Paused",
      autonomy: { label: "Watch only", level: 1 },
      tasksToday: 9,
      amountToday: "No money",
      soloRate: 88,
    },
  ],
  autonomy: {
    dailyLimit: 250_000,
    perActionCap: 25_000,
    largestToday: 18_750,
    resetsIn: "6h 12m",
    used: [
      { agent: "payables", label: "Payables", category: "blue", amount: 96_300 },
      { agent: "treasury", label: "Treasury", category: "green", amount: 48_000 },
      { agent: "spend", label: "Spend", category: "amber", amount: 38_100 },
    ],
  },
}

export const emptyData: DashboardData = {
  ...sampleData,
  summary: { tasksOvernight: 0 },
  stats: {
    cash: { value: 0, delta: 0, spark: Array(12).fill(0) },
    handled: { value: 0, soloShare: 0, spark: Array(12).fill(0) },
    waiting: { onHold: 0, spark: Array(12).fill(0) },
    timeSaved: { hours: 0, deltaHours: 0, spark: Array(12).fill(0) },
  },
  money: { "7D": [], "14D": [], "30D": [] },
  decisions: [],
  agents: [],
  autonomy: { ...sampleData.autonomy, largestToday: 0, used: [] },
}
