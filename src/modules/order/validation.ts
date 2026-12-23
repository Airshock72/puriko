import { getWeekday } from 'src/core/helpers/clock'
import type { Moment } from 'src/core/helpers/clock'
import { HOURS } from 'src/data/business'
import type { Translation } from 'src/core/i18n/ka'

export type Method = 'pickup' | 'delivery'
export interface OrderFields { method: Method; address: string; date: string; time: string; name: string; phone: string; note: string }
export type FieldName = 'items' | 'address' | 'date' | 'time' | 'name' | 'phone'
export type ErrorId = keyof Translation['order']['errors']
export type OrderErrors = Partial<Record<FieldName, ErrorId>>

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/** A Georgian number with or without +995, or any full international number. */
const isPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  return /^[+\d\s()-]+$/.test(phone) && (/^(995)?[2-7]\d{8}$/.test(digits) || (phone.startsWith('+') && digits.length >= 8 && digits.length <= 15))
}

export const readFields = (form: HTMLFormElement): OrderFields => {
  const data = new FormData(form)
  const read = (name: string) => {
    const value = data.get(name)
    return typeof value === 'string' ? value.trim() : ''
  }
  return {
    method: read('method') === 'delivery' ? 'delivery' : 'pickup',
    address: read('address'), date: read('date'), time: read('time'), name: read('name'), phone: read('phone'), note: read('note')
  }
}

export const getHoursOn = (date: string) => date ? HOURS[getWeekday(date)] : null

export const validate = (fields: OrderFields, itemCount: number, now: Moment): OrderErrors => {
  const errors: OrderErrors = {}
  if (itemCount === 0) errors.items = 'items'
  if (fields.method === 'delivery' && !fields.address) errors.address = 'address'

  const hours = getHoursOn(fields.date)
  if (!fields.date || fields.date < now.date) errors.date = 'date'
  else if (!hours) errors.date = 'sunday'

  const minutes = fields.time ? toMinutes(fields.time) : null
  if (minutes === null || (hours && (minutes < hours[0] || minutes > hours[1]))) errors.time = 'time'
  else if (fields.date === now.date && minutes <= now.minutes) errors.time = 'past'

  if (!fields.name) errors.name = 'name'
  if (!isPhone(fields.phone)) errors.phone = 'phone'
  return errors
}
