import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * design.md §7.1. A gray tray with a header row, holding a white inset panel.
 * Content never sits on the tray directly. Put it in `children` and it lands in the panel.
 */
export function TrayCard({
  icon: Icon,
  title,
  meta,
  action,
  footer,
  className,
  panelClassName,
  children,
}: {
  icon: LucideIcon
  title: React.ReactNode
  /** small inline element after the title (a count badge) */
  meta?: React.ReactNode
  /** right side of the header: a kebab menu or a text link */
  action?: React.ReactNode
  /** quiet row on the tray below the panel (footnote) */
  footer?: React.ReactNode
  className?: string
  panelClassName?: string
  children: React.ReactNode
}) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-xl border border-border bg-surface-tray p-1",
        className,
      )}
    >
      <header className="flex min-h-12 items-center gap-3 px-3 py-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
          <Icon className="size-4" aria-hidden />
        </span>
        <h2 className="truncate text-body font-medium">{title}</h2>
        {meta}
        {action && <div className="ml-auto flex items-center">{action}</div>}
      </header>
      <div
        className={cn(
          "flex flex-1 flex-col rounded-lg border border-border/60 bg-card p-6",
          panelClassName,
        )}
      >
        {children}
      </div>
      {footer && (
        <div className="flex items-center gap-2 px-3 pt-3 pb-2 text-caption text-subtle-foreground">
          {footer}
        </div>
      )}
    </section>
  )
}
