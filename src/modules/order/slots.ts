import type { Moment } from 'src/core/helpers/clock'
import { formatTime } from 'src/core/helpers/format'
import { getHoursOn } from './validation'

export const DAYS_AHEAD = 14
const STEP = 30
/** Shown until a day is chosen: the longest working day. */
const ANY_DAY = [9 * 60, 20 * 60] as const

export const addDays = (date: string, days: number) => {
  const result = new Date(`${date}T00:00:00Z`)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

/** Every half hour from opening to closing, without the times that have passed. */
export const getTimes = (date: string, now: Moment | null): Array<string> => {
  const hours = date ? getHoursOn(date) : ANY_DAY
  if (!hours) return []
  const times: Array<string> = []
  for (let minutes = hours[0]; minutes <= hours[1]; minutes += STEP) {
    if (date !== now?.date || minutes > now.minutes) times.push(formatTime(minutes))
  }
  return times
}
