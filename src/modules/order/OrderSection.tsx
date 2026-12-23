import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { getTbilisiNow } from 'src/core/helpers/clock'
import { formatPrice, formatTime } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { useTbilisiNow } from 'src/core/helpers/useTbilisiNow'
import { BUSINESS } from 'src/data/business'
import { getItem, GROUP_IDS, GROUPS } from 'src/data/menu'
import type { ItemId } from 'src/data/menu'
import { IS_DEMO } from 'src/data/site'
import { useOrder } from './context'
import { DemoNotice } from './DemoNotice'
import { Field } from './Field'
import { buildMessage, getWhatsAppUrl } from './message'
import { QuantityControl } from './QuantityControl'
import { getHoursOn, readFields, validate } from './validation'
import type { FieldName, Method, OrderErrors } from './validation'

const FIELD_ORDER: ReadonlyArray<FieldName> = ['items', 'address', 'date', 'time', 'name', 'phone']
const METHODS: ReadonlyArray<Method> = ['pickup', 'delivery']

export const OrderSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const { lines, count, total, change } = useOrder()
  const now = useTbilisiNow()
  const [method, setMethod] = useState<Method>('pickup')
  const [errors, setErrors] = useState<OrderErrors>({})
  const [date, setDate] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isNoticeOpen, setIsNoticeOpen] = useState(false)

  const hours = getHoursOn(date) ?? [9 * 60, 20 * 60]
  const getError = (field: FieldName) => {
    const error = errors[field]
    if (!error || (field === 'items' && count > 0)) return undefined
    return t($ => $.order.errors[error], { open: formatTime(hours[0]), close: formatTime(hours[1]) })
  }
  const getProps = (field: FieldName) => ({
    id: `order-${field}`,
    name: field,
    'aria-invalid': getError(field) ? true : undefined,
    'aria-describedby': getError(field) ? `order-${field}-error` : undefined,
    className: 'field'
  })

  const addItem = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value) change(event.target.value as ItemId, 1)
  }

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = readFields(event.currentTarget)
    const found = validate(fields, count, getTbilisiNow())
    setErrors(found)
    const first = FIELD_ORDER.find(field => found[field])
    if (first) {
      document.getElementById(`order-${first}`)?.focus()
      return
    }
    const text = buildMessage(fields, lines, total, locale)
    // Opened directly in the submit handler, so popup blockers allow it
    if (!IS_DEMO) window.open(getWhatsAppUrl(text), '_blank', 'noopener')
    setMessage(text)
    setIsNoticeOpen(IS_DEMO)
  }

  return (
    <section id='order' data-section className='section page-width'>
      <div className='max-w-3xl'>
        <h2 className='text-title font-extrabold'>{t($ => $.order.title)}</h2>
        <p className='mt-4 max-w-[56ch] text-lead text-soft'>{t($ => $.order.lead)}</p>
      </div>

      <form noValidate onSubmit={submit} className='mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <h3 className='text-xl font-extrabold'>{t($ => $.order.items)}</h3>
          {lines.length === 0
            ? <p className='mt-3 text-soft'>{t($ => $.order.empty)}</p>
            : (
              <ul className='mt-1'>
                {lines.map(({ id, quantity }) => (
                  <li key={id} className='menu-row'>
                    <div className='min-w-0 flex-1'>
                      <p className='font-semibold'>{t($ => $.items[id])}</p>
                      <p className='text-soft tabular-nums'>{formatPrice(getItem(id).price * quantity, locale)}</p>
                    </div>
                    <QuantityControl id={id} />
                  </li>
                ))}
              </ul>
            )}
          <Field id='order-items' label={t($ => $.order.addItem)} error={getError('items')} className='mt-6'>
            <select {...getProps('items')} value='' onChange={addItem}>
              <option value=''>{t($ => $.order.choose)}</option>
              {GROUP_IDS.map(group => (
                <optgroup key={group} label={t($ => $.menu.groups[group])}>
                  {GROUPS[group].map(id => <option key={id} value={id}>{t($ => $.items[id])}, {formatPrice(getItem(id).price, locale)}</option>)}
                </optgroup>
              ))}
            </select>
          </Field>
          {count > 0 && (
            <div className='mt-6'>
              <p className='flex items-baseline justify-between gap-4 text-2xl font-extrabold'>
                <span>{t($ => $.order.total)}</span>
                <span className='tabular-nums'>{formatPrice(total, locale)}</span>
              </p>
              <p className='mt-1 text-sm text-soft'>{t($ => $.order.totalNote)}</p>
            </div>
          )}
        </div>

        <div className='grid content-start gap-5 sm:grid-cols-2'>
          <fieldset className='sm:col-span-2'>
            <legend className='mb-1.5 text-xl font-extrabold'>{t($ => $.order.method)}</legend>
            <div className='flex flex-wrap gap-x-6'>
              {METHODS.map(option => (
                <label key={option} className='filling-option text-lg!'>
                  <input type='radio' name='method' value={option} checked={method === option} onChange={() => setMethod(option)} className='sr-only' />
                  {t($ => $.order[option])}
                </label>
              ))}
            </div>
          </fieldset>
          {method === 'delivery' && (
            <Field id='order-address' label={t($ => $.order.address)} error={getError('address')} className='sm:col-span-2'>
              <input {...getProps('address')} type='text' autoComplete='street-address' maxLength={200} />
            </Field>
          )}
          <Field id='order-date' label={t($ => $.order.date)} error={getError('date')}>
            <input {...getProps('date')} type='date' min={now?.date} value={date} onChange={event => setDate(event.target.value)} />
          </Field>
          <Field id='order-time' label={t($ => $.order.time)} error={getError('time')}>
            <input {...getProps('time')} type='time' step={900} />
          </Field>
          <Field id='order-name' label={t($ => $.order.name)} error={getError('name')}>
            <input {...getProps('name')} type='text' autoComplete='name' maxLength={80} />
          </Field>
          <Field id='order-phone' label={t($ => $.order.phone)} error={getError('phone')}>
            <input {...getProps('phone')} type='tel' autoComplete='tel' maxLength={24} />
          </Field>
          <Field id='order-note' label={t($ => $.order.note)} className='sm:col-span-2'>
            <textarea id='order-note' name='note' rows={3} maxLength={500} className='field' />
          </Field>
          <div className='sm:col-span-2'>
            <button type='submit' className='button button-action w-full sm:w-auto'>{t($ => $.order.submit)}</button>
            <p className='mt-4 text-sm text-soft'>
              {message && !IS_DEMO && <>{t($ => $.order.fallback)} <ExternalLink href={getWhatsAppUrl(message)} className='text-link'>{t($ => $.order.fallbackLink)}</ExternalLink>, </>}
              {t($ => $.order.orCall)} <a href={BUSINESS.phone.href} className='text-link whitespace-nowrap'>{BUSINESS.phone.display}</a>
            </p>
          </div>
        </div>
      </form>
      {isNoticeOpen && message && <DemoNotice message={message} onClose={() => setIsNoticeOpen(false)} />}
    </section>
  )
}
