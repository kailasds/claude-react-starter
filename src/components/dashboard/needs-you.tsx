import { useState } from "react"
import { ChevronRight, CreditCard, Inbox, Landmark, Receipt, ShieldCheck, type LucideIcon } from "lucide-react"
import { toast } from "sonner"

import { iconTileVariants } from "@/components/patterns/category"
import { TrayCard } from "@/components/patterns/tray-card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import type { AgentId, Decision } from "./data"
import { moneyFull } from "./format"
import { SectionEmpty } from "./section-states"

const agentIcon: Record<AgentId, LucideIcon> = {
  treasury: Landmark,
  payables: Receipt,
  spend: CreditCard,
  receivables: Receipt,
  close: Receipt,
}

function ViewAll() {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault()
        toast("The full Needs you list isn't part of this sample")
      }}
      className="flex items-center gap-1 rounded-md text-caption font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      View all <ChevronRight className="size-3.5" aria-hidden />
    </a>
  )
}

export function NeedsYou({
  decisions,
  loading,
  onResolve,
}: {
  decisions: Decision[]
  loading: boolean
  onResolve: (id: string) => void
}) {
  const [reviewing, setReviewing] = useState<Decision | null>(null)

  const approve = (d: Decision, verb = "Approved") => {
    onResolve(d.id)
    toast.success(`${verb}: ${d.title}`, { description: "Signed proof receipt saved to Proof." })
  }

  return (
    <TrayCard
      icon={Inbox}
      title="Needs you"
      meta={
        decisions.length > 0 && (
          <span className="rounded-md bg-warning-soft px-1.5 text-caption font-medium text-warning-soft-foreground tabular-nums">
            {decisions.length}
          </span>
        )
      }
      action={<ViewAll />}
      panelClassName="p-0"
      footer={
        <>
          <ShieldCheck className="size-4" aria-hidden />
          Every decision gets a signed proof receipt.
        </>
      }
    >
      {loading ? (
        <ul aria-busy="true" aria-label="Loading decisions" className="divide-y divide-border">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-4">
              <Skeleton className="size-10 rounded-lg" />
              <div className="flex-1">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="mt-2 h-3 w-36" />
              </div>
              <Skeleton className="h-9 w-20" />
            </li>
          ))}
        </ul>
      ) : decisions.length === 0 ? (
        <div className="flex flex-1 items-center p-6">
          <SectionEmpty
            icon={Inbox}
            title="Nothing needs you right now"
            description="Your agents are working inside policy. Anything over a limit lands here first."
          />
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {decisions.map((d) => {
            const Icon = agentIcon[d.agent]
            return (
              <li key={d.id} className="flex items-center gap-3 px-4 py-4">
                <span className={iconTileVariants({ category: d.category, size: "lg" })}>
                  <Icon aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body font-medium">{d.title}</p>
                  <p className="mt-1 truncate text-caption text-muted-foreground">{d.detail}</p>
                </div>
                {d.kind === "approve" ? (
                  <Button size="lg" className="px-4 font-semibold" onClick={() => approve(d)}>
                    Approve
                  </Button>
                ) : (
                  <Button size="lg" variant="outline" className="bg-card px-4 font-semibold" onClick={() => setReviewing(d)}>
                    Review
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      )}

      <Dialog open={!!reviewing} onOpenChange={(o) => !o && setReviewing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{reviewing?.title}</DialogTitle>
            <DialogDescription>
              Payables held this payment because Northwind's bank details changed 2 days ago.
              Confirm the new account with Northwind by phone before releasing{" "}
              <span className="tabular-nums">{reviewing && moneyFull(reviewing.amount)}</span>.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Keep on hold</Button>
            </DialogClose>
            <Button
              onClick={() => {
                if (reviewing) approve(reviewing, "Released")
                setReviewing(null)
              }}
            >
              Release payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TrayCard>
  )
}
