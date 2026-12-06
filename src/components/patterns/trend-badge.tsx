import { ArrowUpRight, type LucideIcon } from "lucide-react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * design.md §8, delta/trend:
 * - inline: icon + colored value + muted context (stat cards)
 * - pill: tinted chip (beside a section headline number)
 */
const valueTone = cva("font-medium tabular-nums", {
  variants: {
    tone: {
      success: "text-success-text",
      warning: "text-warning-text",
      neutral: "text-foreground",
    },
  },
})

const pillTone = cva(
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-caption tabular-nums",
  {
    variants: {
      tone: {
        success: "bg-success-soft text-success-soft-foreground",
        warning: "bg-warning-soft text-warning-soft-foreground",
        neutral: "bg-secondary text-muted-foreground",
      },
    },
  },
)

type Tone = "success" | "warning" | "neutral"

export function TrendBadge({
  variant = "inline",
  tone = "success",
  icon: Icon = ArrowUpRight,
  value,
  context,
  className,
}: {
  variant?: "inline" | "pill"
  tone?: Tone
  icon?: LucideIcon
  value: React.ReactNode
  context?: React.ReactNode
  className?: string
}) {
  if (variant === "pill") {
    return (
      <span className={cn(pillTone({ tone }), className)}>
        <Icon className="size-3.5" aria-hidden />
        {value}
        {context && <span>{context}</span>}
      </span>
    )
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-caption", className)}>
      <Icon className={cn("size-3.5", valueTone({ tone }))} aria-hidden />
      <span className={valueTone({ tone })}>{value}</span>
      {context && <span className="text-subtle-foreground">{context}</span>}
    </span>
  )
}
