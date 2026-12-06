import { useCallback, useEffect, useState } from "react"
import { emptyData, sampleData, type DashboardData } from "./data"

export type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: DashboardData }

/**
 * Simulated fetch for the sample dashboard. Force a state with a query param to see the
 * designed states: ?state=loading · ?state=empty · ?state=error
 */
export function useDashboardData() {
  const forced = new URLSearchParams(window.location.search).get("state")
  const [state, setState] = useState<LoadState>({ status: "loading" })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (forced === "loading") return
    const timer = setTimeout(() => {
      if (forced === "error" && attempt === 0) {
        setState({
          status: "error",
          message: "We couldn't reach your ledger just now. Your agents keep running; only this view is out of date.",
        })
        return
      }
      setState({ status: "ready", data: forced === "empty" ? emptyData : sampleData })
    }, 700)
    return () => clearTimeout(timer)
  }, [forced, attempt])

  const retry = useCallback(() => {
    setState({ status: "loading" })
    setAttempt((a) => a + 1)
  }, [])

  return { state, retry }
}
