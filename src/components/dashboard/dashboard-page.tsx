import { useMemo, useState } from "react"
import { Plus, Shield, TriangleAlert } from "lucide-react"
import { toast } from "sonner"

import { TrayCard } from "@/components/patterns/tray-card"
import { Button } from "@/components/ui/button"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AgentsTable } from "./agents-table"
import { AppSidebar } from "./app-sidebar"
import { AutonomyDonut } from "./autonomy-donut"
import type { Agent } from "./data"
import { MoneyChart } from "./money-chart"
import { NeedsYou } from "./needs-you"
import { SectionError } from "./section-states"
import { StatCards, StatCardsSkeleton } from "./stat-cards"
import { TopBar } from "./top-bar"
import { useDashboardData } from "./use-dashboard-data"

export function DashboardPage() {
  const { state, retry } = useDashboardData()
  const [resolved, setResolved] = useState<string[]>([])
  const [pausedAll, setPausedAll] = useState(false)

  const data = state.status === "ready" ? state.data : null
  const decisions = useMemo(
    () => (data?.decisions ?? []).filter((d) => !resolved.includes(d.id)),
    [data, resolved],
  )
  const agents: Agent[] = useMemo(
    () =>
      (data?.agents ?? []).map((a) =>
        pausedAll ? { ...a, status: "paused" as const, statusLabel: "Paused" } : a,
      ),
    [data, pausedAll],
  )

  const togglePause = () => {
    setPausedAll((p) => !p)
    toast(pausedAll ? "Agents resumed" : "All agents paused", {
      description: pausedAll
        ? "Each agent picks up from where it stopped."
        : "No money moves until you resume. Scheduled payments wait in the queue.",
    })
  }

  const loading = state.status === "loading"

  return (
    <SidebarProvider style={{ "--sidebar-width": "16.5rem" } as React.CSSProperties}>
      <AppSidebar
        data={data}
        failed={state.status === "error"}
        needsCount={decisions.length}
        pausedAll={pausedAll}
        onTogglePause={togglePause}
      />
      {/* design.md §6: the one framed panel. Rounded shell tier, hairline border, no shadow. */}
      <SidebarInset className="min-w-0 border-border md:peer-data-[variant=inset]:m-3 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:shadow-none">
        <TopBar orgName={data?.org.name ?? "Fernwood Labs"} />

        <div className="flex flex-col gap-7 px-4 pb-9 md:px-9">
          <section className="flex flex-wrap items-end justify-between gap-4 pt-4">
            <div>
              <h1 className="text-title font-medium">
                Good morning{data ? `, ${data.user.name.split(" ")[0]}` : ""}
              </h1>
              <p className="mt-2 text-body text-muted-foreground">
                {data
                  ? data.summary.tasksOvernight > 0
                    ? `Your agents closed ${data.summary.tasksOvernight} tasks overnight. ${
                        decisions.length === 0
                          ? "Nothing is waiting on you."
                          : `${decisions.length} decision${decisions.length === 1 ? " is" : "s are"} waiting on you.`
                      }`
                    : "No agent activity yet. Create your first agent to get started."
                  : state.status === "error"
                    ? "Today's summary is unavailable."
                    : "Catching up on overnight activity…"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="lg"
                className="h-10 bg-card px-4 font-semibold"
                onClick={() => toast("Policies aren't part of this sample")}
              >
                Policies <Shield data-icon="inline-end" aria-hidden />
              </Button>
              <Button
                size="lg"
                className="h-10 px-4 font-semibold"
                onClick={() => toast("Agent setup isn't part of this sample")}
              >
                New agent <Plus data-icon="inline-end" aria-hidden />
              </Button>
            </div>
          </section>

          {state.status === "error" ? (
            <TrayCard icon={TriangleAlert} title="Today">
              <SectionError message={state.message} onRetry={retry} />
            </TrayCard>
          ) : (
            <>
              {data ? <StatCards data={data} waitingCount={decisions.length} /> : <StatCardsSkeleton />}

              <div className="grid grid-cols-1 gap-7 xl:grid-cols-3">
                <div className="min-w-0 xl:col-span-2">
                  <MoneyChart data={data} />
                </div>
                <NeedsYou
                  decisions={decisions}
                  loading={loading}
                  onResolve={(id) => setResolved((r) => [...r, id])}
                />
              </div>

              <div className="grid grid-cols-1 gap-7 xl:grid-cols-3">
                <div className="min-w-0 xl:col-span-2">
                  <AgentsTable agents={agents} loading={loading} />
                </div>
                <AutonomyDonut data={data} />
              </div>
            </>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
