import { useEffect, useState } from 'react'
import type { OrderLine } from './context'

interface ShownLine extends OrderLine { isLeaving: boolean }

const LEAVE_TIME = 350

/** The order lines, plus those just removed, which stay long enough to fold away. */
export const useLeavingLines = (lines: ReadonlyArray<OrderLine>) => {
  const [state, setState] = useState(() => ({ lines, shown: lines.map((line): ShownLine => ({ ...line, isLeaving: false })) }))

  if (state.lines !== lines) {
    const kept = state.shown.map(line => {
      const current = lines.find(({ id }) => id === line.id)
      return current ? { ...current, isLeaving: false } : { ...line, isLeaving: true }
    })
    const added = lines.filter(({ id }) => !state.shown.some(line => line.id === id)).map(line => ({ ...line, isLeaving: false }))
    setState({ lines, shown: [...kept, ...added] })
  }

  const hasLeaving = state.shown.some(line => line.isLeaving)
  useEffect(() => {
    if (!hasLeaving) return
    const timer = window.setTimeout(() => {
      setState(current => ({ ...current, shown: current.shown.filter(line => !line.isLeaving) }))
    }, LEAVE_TIME)
    return () => window.clearTimeout(timer)
  }, [hasLeaving, lines])

  return state.shown
}
