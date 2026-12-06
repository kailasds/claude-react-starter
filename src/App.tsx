import { LucideProvider } from 'lucide-react'
import { DashboardPage } from '@/components/dashboard/dashboard-page'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

function App() {
  return (
    // design.md §8: one stroke width for every lucide icon in the app.
    <LucideProvider strokeWidth={1.5}>
      <TooltipProvider delayDuration={500}>
        <DashboardPage />
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </LucideProvider>
  )
}

export default App
