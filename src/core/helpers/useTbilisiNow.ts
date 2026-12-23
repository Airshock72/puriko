import { useEffect, useState } from 'react'
import { getTbilisiNow } from './clock'
import type { Moment } from './clock'

/** Null in the built HTML and on the first render, because the build time is not the visitor's time. */
export const useTbilisiNow = () => {
  const [now, setNow] = useState<Moment | null>(null)
  useEffect(() => {
    const update = () => setNow(getTbilisiNow())
    const first = window.setTimeout(update)
    const timer = window.setInterval(update, 30_000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(timer)
    }
  }, [])
  return now
}
