import {
  Building2,
  ChevronDown,
  ChevronsUpDown,
  FileBadge,
  Inbox,
  Lock,
  LogOut,
  Pause,
  Play,
  Settings,
  Shield,
  Sun,
  UserRound,
  Users,
  Wallet,
} from "lucide-react"
import { toast } from "sonner"

import { iconTileVariants } from "@/components/patterns/category"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { DashboardData } from "./data"
import { moneyK } from "./format"

const nav = [
  { label: "Today", icon: Sun, active: true },
  { label: "Needs you", icon: Inbox, count: "needs" as const },
  { label: "Agents", icon: Users, count: "agents" as const },
  { label: "Money", icon: Wallet },
  { label: "Policies", icon: Shield },
  { label: "Proof", icon: FileBadge },
]

const controls = [
  { label: "Emergency lock", icon: Lock },
  { label: "Settings", icon: Settings },
]

const comingSoon = (label: string) => () =>
  toast(`${label} isn't part of this sample`, { description: "Only the Today view is built." })

export function AppSidebar({
  data,
  failed,
  needsCount,
  pausedAll,
  onTogglePause,
}: {
  data: DashboardData | null
  failed: boolean
  needsCount: number
  pausedAll: boolean
  onTogglePause: () => void
}) {
  const running = data ? data.agents.filter((a) => a.status !== "paused").length : 0
  const used = data ? data.autonomy.used.reduce((s, u) => s + u.amount, 0) : 0
  const limit = data?.autonomy.dailyLimit ?? 1

  return (
    <Sidebar variant="inset" className="px-3 py-4">
      <SidebarHeader className="gap-4 p-0">
        <div className="flex items-center justify-between px-2">
          <span className="text-display font-semibold tracking-tight">fiscent</span>
          <SidebarTrigger className="text-muted-foreground" />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className={iconTileVariants({ category: "blue", size: "lg" })}>
                <Building2 aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body font-medium">
                  {data?.org.name ?? "Fernwood Labs"}
                </span>
                <span className="block truncate text-caption text-muted-foreground">
                  {data?.org.scope ?? " "}
                </span>
              </span>
              <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width)">
            <DropdownMenuLabel>Entities</DropdownMenuLabel>
            <DropdownMenuItem>Fernwood Labs Inc. · US</DropdownMenuItem>
            <DropdownMenuItem>Fernwood Labs Ltd · UK</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      <SidebarContent className="mt-6 gap-4">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {nav.map((item) => {
                const count =
                  item.count === "needs"
                    ? needsCount
                    : item.count === "agents"
                      ? (data?.agents.length ?? 0)
                      : 0
                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={item.active}
                      onClick={item.active ? undefined : comingSoon(item.label)}
                      className="h-10 gap-3 rounded-lg px-3 text-body"
                    >
                      <item.icon className="size-[18px]!" aria-hidden />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {count > 0 && (
                      <SidebarMenuBadge className="top-2.5! right-3 text-muted-foreground">
                        {count}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 text-xs font-medium tracking-[0.08em] text-subtle-foreground uppercase">
            Controls
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {controls.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    onClick={comingSoon(item.label)}
                    className="h-10 gap-3 rounded-lg px-3 text-body"
                  >
                    <item.icon className="size-[18px]!" aria-hidden />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-4 p-0">
        <div className="rounded-xl border border-border bg-card p-4">
          {data ? (
            <>
              <p className="flex items-center gap-2 text-body font-medium">
                <span
                  className={cn(
                    "size-2 rounded-full",
                    pausedAll || running === 0 ? "bg-subtle-foreground" : "bg-success",
                  )}
                  aria-hidden
                />
                {pausedAll
                  ? "All agents paused"
                  : `${running} agent${running === 1 ? "" : "s"} running`}
              </p>
              <p className="mt-2 text-caption text-muted-foreground">
                Daily autonomy limit · <span className="tabular-nums">{moneyK(used)}</span> of{" "}
                <span className="tabular-nums">{moneyK(limit)}</span> used
              </p>
              <div
                className="mt-3 h-1.5 rounded-full bg-track"
                role="progressbar"
                aria-label="Daily autonomy limit used"
                aria-valuemin={0}
                aria-valuemax={limit}
                aria-valuenow={used}
              >
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(100, (used / limit) * 100)}%` }}
                />
              </div>
              <Button
                variant="outline"
                size="lg"
                className="mt-4 w-full bg-card font-semibold"
                onClick={onTogglePause}
                disabled={data.agents.length === 0}
              >
                {pausedAll ? "Resume all agents" : "Pause all agents"}
                {pausedAll ? <Play data-icon="inline-end" /> : <Pause data-icon="inline-end" />}
              </Button>
            </>
          ) : failed ? (
            <p className="text-caption text-muted-foreground">
              Agent status is unavailable while this view is out of date. Agents keep running.
            </p>
          ) : (
            <div className="flex flex-col gap-3" aria-hidden>
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-44" />
              <Skeleton className="h-1.5 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg p-2 text-left outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Avatar size="lg">
                <AvatarFallback className="bg-primary-soft text-primary-soft-foreground">
                  {data?.user.initials ?? ""}
                </AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body font-medium">
                  {data?.user.name ?? " "}
                </span>
                <span className="block truncate text-caption text-muted-foreground">
                  {data?.user.role ?? " "}
                </span>
              </span>
              <ChevronsUpDown className="size-4 text-muted-foreground" aria-hidden />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-56">
            <DropdownMenuItem onClick={comingSoon("Profile")}>
              <UserRound /> Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={comingSoon("Sign out")}>
              <LogOut /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
