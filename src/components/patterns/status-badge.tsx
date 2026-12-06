import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/** design.md §8: status is a soft filled pill with a leading dot. Never a bare dot next to text. */
const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-caption whitespace-nowrap before:size-1.5 before:shrink-0 before:rounded-full before:bg-current",
  {
    variants: {
      status: {
        working: "bg-primary-soft text-primary-soft-foreground",
        attention: "bg-warning-soft text-warning-soft-foreground",
        idle: "bg-secondary text-muted-foreground",
        paused: "bg-secondary text-muted-foreground",
      },
    },
  },
)

export type Status = NonNullable<VariantProps<typeof statusBadgeVariants>["status"]>

export function StatusBadge({
  status,
  children,
  className,
}: {
  status: Status
  children: React.ReactNode
  className?: string
}) {
  return <span className={cn(statusBadgeVariants({ status }), className)}>{children}</span>
}
