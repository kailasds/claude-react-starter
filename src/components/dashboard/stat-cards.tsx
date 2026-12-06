import { Clock, Inbox, Minus, MoreVertical, Users, Wallet, type LucideIcon } from "lucide-react"
import { toast } from "sonner"

import type { Category } from "@/components/patterns/category"
import { BarSpark } from "@/components/patterns/meters"
import { TrayCard } from "@/components/patterns/tray-card"
import { TrendBadge } from "@/components/patterns/trend-badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import type { DashboardData } from "./data"
import { money, moneyK } from "./format"

type Stat = {
  icon: LucideIcon
  title: string
  value: string
  category: Category
  spark: number[]
  trend: React.ReactNode
}

function CardMenu({ title }: { title: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`${title} options`} className="text-muted-foreground">
          <MoreVertical aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => toast(`${title}: details aren't part of this sample`)}>
          View details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast(`${title} hidden from Today`, { description: "Not really. This is a sample." })}>
          Hide from Today
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A zero change is not good news: render it neutral, not green. */
function delta(n: number, value: string, context: string) {
  return n === 0 ? (
    <TrendBadge tone="neutral" icon={Minus} value="No activity" context="yet" />
  ) : (
    <TrendBadge value={value} context={context} />
  )
}

function toStats(d: DashboardData, waitingCount: number): Stat[] {
  const s = d.stats
  return [
    {
      icon: Wallet,
      title: "Cash on hand",
      value: money(s.cash.value),
      category: "blue",
      spark: s.cash.spark,
      trend: delta(s.cash.delta, `+${s.cash.delta}%`, "vs last week"),
    },
    {
      icon: Users,
      title: "Handled by agents",
      value: String(s.handled.value),
      category: "purple",
      spark: s.handled.spark,
      trend: delta(s.handled.soloShare, `${s.handled.soloShare}%`, "without you"),
    },
    {
      icon: Inbox,
      title: "Waiting on you",
      value: String(waitingCount),
      category: "amber",
      spark: s.waiting.spark,
      trend:
        waitingCount > 0 ? (
          <TrendBadge tone="warning" icon={Clock} value={moneyK(s.waiting.onHold)} context="on hold" />
        ) : (
          <TrendBadge tone="neutral" icon={Clock} value="Nothing" context="on hold" />
        ),
    },
    {
      icon: Clock,
      title: "Time saved",
      value: `${s.timeSaved.hours}h`,
      category: "green",
      spark: s.timeSaved.spark,
      trend: delta(s.timeSaved.deltaHours, `+${s.timeSaved.deltaHours}h`, "this week"),
    },
  ]
}

const grid = "grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4"

export function StatCards({ data, waitingCount }: { data: DashboardData; waitingCount: number }) {
  return (
    <div className={grid}>
      {toStats(data, waitingCount).map((stat) => (
        <TrayCard
          key={stat.title}
          icon={stat.icon}
          title={stat.title}
          action={<CardMenu title={stat.title} />}
          panelClassName="flex-row items-end justify-between gap-4"
        >
          <div className="min-w-0">
            <p className="text-display tabular-nums">{stat.value}</p>
            <div className="mt-2">{stat.trend}</div>
          </div>
          <BarSpark values={stat.spark} category={stat.category} label={`${stat.title}, last 12 days`} />
        </TrayCard>
      ))}
    </div>
  )
}

export function StatCardsSkeleton() {
  return (
    <div className={grid} aria-busy="true" aria-label="Loading stats">
      {[Wallet, Users, Inbox, Clock].map((Icon, i) => (
        <TrayCard key={i} icon={Icon} title={<Skeleton className="h-4 w-28" />}>
          <Skeleton className="h-10 w-32" />
          <Skeleton className="mt-3 h-3 w-36" />
        </TrayCard>
      ))}
    </div>
  )
}
