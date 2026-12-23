import { formatPrice } from 'src/core/helpers/format'
import type { Locale } from 'src/core/helpers/locale'
import { I18N } from 'src/core/i18n'
import { BUSINESS } from 'src/data/business'
import { getItem } from 'src/data/menu'
import type { OrderLine } from './context'
import type { OrderFields } from './validation'

export const buildMessage = (fields: OrderFields, lines: ReadonlyArray<OrderLine>, total: number, locale: Locale) => {
  const { t } = I18N[locale]
  const [year, month, day] = fields.date.split('-')
  const items = lines.map(({ id, quantity }) => `• ${t($ => $.items[id])} × ${quantity}: ${formatPrice(getItem(id).price * quantity, locale)}`)
  const details = [
    `${t($ => $.order.message.method)}: ${t($ => $.order[fields.method])}`,
    fields.method === 'delivery' && `${t($ => $.order.message.address)}: ${fields.address}`,
    `${t($ => $.order.message.when)}: ${day}.${month}.${year}, ${fields.time}`,
    `${t($ => $.order.message.name)}: ${fields.name}`,
    `${t($ => $.order.message.phone)}: ${fields.phone}`,
    fields.note && `${t($ => $.order.message.note)}: ${fields.note}`
  ].filter(Boolean)
  return [
    t($ => $.order.message.greeting), '', ...items, `${t($ => $.order.message.total)}: ${formatPrice(total, locale)}`, '', ...details
  ].join('\n')
}

export const getWhatsAppUrl = (message: string) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`
