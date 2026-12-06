import { BanknoteArrowDown, BookOpen, ChevronRight, CreditCard, Landmark, Plus, Receipt, Users, type LucideIcon } from "lucide-react"
import { toast } from "sonner"

import { iconTileVariants } from "@/components/patterns/category"
import { AutonomyMeter, RateBar } from "@/components/patterns/meters"
import { StatusBadge } from "@/components/patterns/status-badge"
import { TrayCard } from "@/components/patterns/tray-card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Agent, AgentId } from "./data"
import { SectionEmpty } from "./section-states"

const agentIcon: Record<AgentId, LucideIcon> = {
  payables: Receipt,
  receivables: BanknoteArrowDown,
  spend: CreditCard,
  treasury: Landmark,
  close: BookOpen,
}

function ManageLink() {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault()
        toast("Agent management isn't part of this sample")
      }}
      className="flex items-center gap-1 rounded-md text-caption font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      Manage agents <ChevronRight className="size-3.5" aria-hidden />
    </a>
  )
}

export function AgentsTable({ agents, loading }: { agents: Agent[]; loading: boolean }) {
  return (
    <TrayCard
      icon={Users}
      title="Agents"
      meta={!loading && <span className="text-caption text-muted-foreground tabular-nums">{agents.length}</span>}
      action={<ManageLink />}
      panelClassName="p-0"
    >
      {loading ? (
        <div aria-busy="true" aria-label="Loading agents" className="divide-y divide-border">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-4">
              <Skeleton className="size-9 rounded-lg" />
              <Skeleton className="h-4 w-40" />
              <Skeleton className="ml-auto h-4 w-24" />
            </div>
          ))}
        </div>
      ) : agents.length === 0 ? (
        <div className="p-6">
          <SectionEmpty
            icon={Users}
            title="No agents yet"
            description="Start with Payables: it pays approved bills on their due date and asks you about anything unusual."
            action={
              <Button onClick={() => toast("Agent setup isn't part of this sample")}>
                New agent <Plus data-icon="inline-end" aria-hidden />
              </Button>
            }
          />
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {["Agent", "Status", "Autonomy", "Today", "Solo rate"].map((h) => (
                <TableHead key={h} className="h-11 px-4 text-caption font-normal text-subtle-foreground">
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((a) => {
              const Icon = agentIcon[a.id]
              return (
                <TableRow key={a.id} className="hover:bg-surface-tray/60">
                  <TableCell className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className={iconTileVariants({ category: a.category })}>
                        <Icon aria-hidden />
                      </span>
                      <div>
                        <p className="text-body font-semibold">{a.name}</p>
                        <p className="mt-0.5 text-caption text-muted-foreground">{a.purpose}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4">
                    <StatusBadge status={a.status}>{a.statusLabel}</StatusBadge>
                  </TableCell>
                  <TableCell className="px-4">
                    <p className="mb-2 text-sm">{a.autonomy.label}</p>
                    <AutonomyMeter level={a.autonomy.level} category={a.category} />
                  </TableCell>
                  <TableCell className="px-4">
                    <p className="text-sm tabular-nums">{a.tasksToday} tasks</p>
                    <p className="mt-0.5 text-caption text-muted-foreground tabular-nums">{a.amountToday}</p>
                  </TableCell>
                  <TableCell className="w-44 px-4">
                    <RateBar value={a.soloRate} category={a.category} />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      )}
    </TrayCard>
  )
}
