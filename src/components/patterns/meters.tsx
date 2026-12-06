import { cn } from "@/lib/utils"
import { categoryFill, type Category } from "./category"

/** design.md §7.2: thin vertical bars, each over a full-height ghost track. */
export function BarSpark({
  values,
  category,
  label,
}: {
  values: number[]
  category: Category
  label: string
}) {
  const max = Math.max(...values, 1)
  return (
    <div role="img" aria-label={label} className="flex h-12 items-end gap-[3px]">
      {values.map((v, i) => (
        <div key={i} className="relative h-full w-1 rounded-full bg-track">
          <div
            className={cn("absolute inset-x-0 bottom-0 rounded-full", categoryFill[category])}
            style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
          />
        </div>
      ))}
    </div>
  )
}

/** design.md §7.4: four dashes; filled count = autonomy level. */
export function AutonomyMeter({ level, category }: { level: 1 | 2 | 3 | 4; category: Category }) {
  return (
    <div className="flex gap-1" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn("h-1 w-7 rounded-full", i <= level ? categoryFill[category] : "bg-track")}
        />
      ))}
    </div>
  )
}

/** design.md §8: 6px rate bar with a right-aligned tabular value. */
export function RateBar({ value, category }: { value: number; category: Category }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 w-full min-w-16 rounded-full bg-track">
        <div
          className={cn("h-full rounded-full", categoryFill[category])}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-9 text-right text-caption tabular-nums">{value}%</span>
    </div>
  )
}
