import { HOURS } from 'src/data/business'
import type { Weekday } from 'src/data/business'

export interface Moment { date: string; weekday: Weekday; minutes: number }

/** The date and time in Tbilisi, whatever the visitor's own time zone is. */
export const getTbilisiNow = (): Moment => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tbilisi', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date())
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? ''
  const date = `${get('year')}-${get('month')}-${get('day')}`
  return { date, weekday: getWeekday(date), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export const getWeekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay() as Weekday

export const isOpenAt = ({ weekday, minutes }: Moment) => {
  const hours = HOURS[weekday]
  return Boolean(hours && minutes >= hours[0] && minutes < hours[1])
}
