import { ChartPie, ChevronRight } from "lucide-react"
import { Cell, Pie, PieChart } from "recharts"
import { toast } from "sonner"

import { categoryFill, categoryVar } from "@/components/patterns/category"
import { TrayCard } from "@/components/patterns/tray-card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { DashboardData } from "./data"
import { moneyFull, moneyK } from "./format"

export function AutonomyDonut({ data }: { data: DashboardData | null }) {
  return (
    <TrayCard
      icon={ChartPie}
      title="Autonomy limit today"
      action={
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            toast("Editing limits isn't part of this sample")
          }}
          className="flex items-center gap-1 rounded-md text-caption font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Edit <ChevronRight className="size-3.5" aria-hidden />
        </a>
      }
    >
      {!data ? (
        <div aria-busy="true" aria-label="Loading autonomy limit" className="flex items-center gap-6">
          <Skeleton className="size-40 rounded-full" />
          <div className="flex flex-1 flex-col gap-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      ) : (
        <DonutBody data={data} />
      )}
    </TrayCard>
  )
}

function DonutBody({ data }: { data: DashboardData }) {
  const { used, dailyLimit, perActionCap, largestToday, resetsIn } = data.autonomy
  const usedTotal = used.reduce((s, u) => s + u.amount, 0)
  const available = Math.max(0, dailyLimit - usedTotal)
  const pct = Math.round((usedTotal / dailyLimit) * 100)

  const slices = [
    ...used.map((u) => ({ name: u.label, value: u.amount, color: categoryVar[u.category] })),
    { name: "Available", value: available, color: "var(--track)" },
  ]
  const config = Object.fromEntries(slices.map((s) => [s.name, { label: s.name, color: s.color }])) satisfies ChartConfig

  const legend = [
    ...used.map((u) => ({ label: u.label, value: u.amount, dot: categoryFill[u.category] })),
    { label: "Available", value: available, dot: "bg-track" },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative size-40 shrink-0">
          <ChartContainer config={config} className="aspect-square size-40">
            <PieChart>
              <Pie
                data={slices}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={80}
                startAngle={90}
                endAngle={-270}
                paddingAngle={2}
                cornerRadius={3}
                stroke="none"
                isAnimationActive={false}
              >
                {slices.map((s) => (
                  <Cell key={s.name} fill={s.color} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-section font-medium tabular-nums">{pct}%</span>
            <span className="text-caption text-muted-foreground">used</span>
          </div>
        </div>

        <dl className="w-full flex-1">
          {legend.map((l) => (
            <div key={l.label} className="flex items-center justify-between gap-3 py-1.5">
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className={cn("size-2 rounded-full", l.dot)} aria-hidden />
                {l.label}
              </dt>
              <dd className="text-sm font-medium tabular-nums">{moneyK(l.value)}</dd>
            </div>
          ))}
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
            <dt className="text-sm text-muted-foreground">Daily limit</dt>
            <dd className="text-sm font-medium tabular-nums">{moneyK(dailyLimit)}</dd>
          </div>
        </dl>
      </div>

      <dl className="divide-y divide-border border-t border-border">
        {[
          ["Per action cap", moneyFull(perActionCap)],
          ["Largest today", largestToday ? moneyFull(largestToday) : "None yet"],
          ["Resets in", resetsIn],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-3">
            <dt className="text-sm text-muted-foreground">{k}</dt>
            <dd className="text-body font-medium tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
