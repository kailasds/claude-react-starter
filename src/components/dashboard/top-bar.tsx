import { useEffect, useRef, useState } from "react"
import { Bell, CalendarDays, ChevronDown, Search } from "lucide-react"
import { toast } from "sonner"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function TopBar({ orgName }: { orgName: string }) {
  const searchRef = useRef<HTMLInputElement>(null)
  const [date, setDate] = useState<Date>(new Date(2026, 9, 7))
  const [dateOpen, setDateOpen] = useState(false)

  // ⌘K / Ctrl+K focuses the agent search, matching the hint in the field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="flex flex-wrap items-center gap-3 px-4 pt-6 pb-4 md:px-9">
      <SidebarTrigger className="md:hidden" />
      <Breadcrumb className="mr-auto">
        <BreadcrumbList className="text-sm">
          <BreadcrumbItem>
            <BreadcrumbLink href="#">{orgName}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Today</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <form
        className="order-last w-full sm:order-none sm:w-80 lg:w-[22rem]"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          const q = searchRef.current?.value.trim()
          if (q) toast("Asking agents isn't wired in this sample", { description: `“${q}”` })
        }}
      >
        <InputGroup className="h-10 bg-card">
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            ref={searchRef}
            placeholder="Ask your agents anything"
            aria-label="Ask your agents anything"
            className="text-sm"
          />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </form>

      <Popover open={dateOpen} onOpenChange={setDateOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="lg" className="h-10 gap-2 bg-card px-3 font-medium">
            <CalendarDays className="text-muted-foreground" aria-hidden />
            <span className="tabular-nums">
              {date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
            </span>
            <ChevronDown className="text-muted-foreground" aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={(d) => {
              if (d) setDate(d)
              setDateOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon-lg" className="size-10 bg-card" aria-label="Notifications">
            <Bell aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>No new notifications</TooltipContent>
      </Tooltip>
    </header>
  )
}
