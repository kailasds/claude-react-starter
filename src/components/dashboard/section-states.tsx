import { RotateCw, TriangleAlert, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

/** Error inside an inset panel: a human message plus a retry path (anti-slop floor). */
export function SectionError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Empty className="gap-3 p-4">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-warning-soft text-warning-text">
          <TriangleAlert aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="text-body">This view didn't load</EmptyTitle>
        <EmptyDescription className="text-caption">{message}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={onRetry}>
          <RotateCw data-icon="inline-start" aria-hidden />
          Try again
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export function SectionEmpty({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <Empty className="gap-3 p-4">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary-soft text-primary-soft-foreground">
          <Icon aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="text-body">{title}</EmptyTitle>
        <EmptyDescription className="text-caption">{description}</EmptyDescription>
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}
