import { useState } from "react"
import { ChartLine } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { TrayCard } from "@/components/patterns/tray-card"
import { TrendBadge } from "@/components/patterns/trend-badge"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { DashboardData } from "./data"
import { longDate, money, moneyK, shortDate } from "./format"
import { SectionEmpty } from "./section-states"

type Range = "7D" | "14D" | "30D"

const config = {
  paidOut: { label: "Paid out", color: "var(--chart-1)" },
  collected: { label: "Collected", color: "var(--chart-2)" },
} satisfies ChartConfig

function Legend() {
  return (
    <ul className="hidden items-center gap-4 text-caption text-muted-foreground lg:flex">
      {(Object.keys(config) as (keyof typeof config)[]).map((k) => (
        <li key={k} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: config[k].color }} aria-hidden />
          {config[k].label}
        </li>
      ))}
    </ul>
  )
}

function RangeToggle({ value, onChange }: { value: Range; onChange: (r: Range) => void }) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v as Range)}
      aria-label="Date range"
      className="rounded-lg bg-secondary p-1"
    >
      {(["7D", "14D", "30D"] as const).map((r) => (
        <ToggleGroupItem
          key={r}
          value={r}
          className="h-7 rounded-md! px-3 text-caption text-muted-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-xs"
        >
          {r}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function MoneyChart({ data }: { data: DashboardData | null }) {
  const [range, setRange] = useState<Range>("14D")
  const points = data?.money[range] ?? []
  const total = points.reduce((s, p) => s + p.paidOut, 0)
  const days = range.replace("D", "")
  // Every other tick on long ranges keeps labels from colliding.
  const interval = range === "30D" ? 4 : range === "14D" ? 1 : 0

  return (
    <TrayCard
      icon={ChartLine}
      title="Money moved by agents"
      action={
        <div className="flex items-center gap-4">
          <Legend />
          <RangeToggle value={range} onChange={setRange} />
        </div>
      }
      panelClassName="gap-4"
    >
      {!data ? (
        <div aria-busy="true" aria-label="Loading chart">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="mt-6 h-[220px] w-full" />
        </div>
      ) : points.length === 0 ? (
        <SectionEmpty
          icon={ChartLine}
          title="No money moved yet"
          description="When an agent pays a bill or collects an invoice, it shows up here within a minute."
        />
      ) : (
        <>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <p className="text-section font-medium tabular-nums">{money(total)}</p>
            <p className="text-sm text-muted-foreground">paid out in {days} days</p>
            <TrendBadge variant="pill" value="12%" context="vs prior" className="self-center" />
          </div>
          <ChartContainer config={config} className="aspect-auto h-[220px] w-full">
            <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="fill-paid-out" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-paidOut)" stopOpacity={0.16} />
                  <stop offset="100%" stopColor="var(--color-paidOut)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 4" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                interval={interval}
                tickFormatter={shortDate}
                tick={{ fill: "var(--subtle-foreground)", fontSize: 13 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={52}
                tickFormatter={(v: number) => moneyK(v)}
                tick={{ fill: "var(--subtle-foreground)", fontSize: 13 }}
              />
              <ChartTooltip
                cursor={{ stroke: "var(--border)" }}
                content={
                  <ChartTooltipContent
                    indicator="line"
                    labelFormatter={(_, payload) => longDate(String(payload?.[0]?.payload?.date ?? ""))}
                    formatter={(value, name) => (
                      <div className="flex w-full items-center justify-between gap-6">
                        <span className="text-muted-foreground">
                          {config[name as keyof typeof config]?.label}
                        </span>
                        <span className="font-medium tabular-nums">{moneyK(Number(value))}</span>
                      </div>
                    )}
                  />
                }
              />
              <Area
                dataKey="paidOut"
                type="monotone"
                stroke="var(--color-paidOut)"
                strokeWidth={2}
                fill="url(#fill-paid-out)"
                activeDot={{ r: 4 }}
              />
              <Area
                dataKey="collected"
                type="monotone"
                stroke="var(--color-collected)"
                strokeWidth={2}
                fill="none"
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ChartContainer>
        </>
      )}
    </TrayCard>
  )
}
