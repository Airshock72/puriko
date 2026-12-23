import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatedPrice } from 'src/core/components/AnimatedPrice'
import { AppImage } from 'src/core/components/AppImage'
import { EdgePie } from 'src/core/components/EdgePie'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { Fold } from 'src/core/components/Fold'
import { Picker } from 'src/core/components/Picker'
import { SliceTitle } from 'src/core/components/SliceTitle'
import { getTbilisiNow } from 'src/core/helpers/clock'
import { formatPrice, formatTime } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { useTbilisiNow } from 'src/core/helpers/useTbilisiNow'
import { BUSINESS } from 'src/data/business'
import { getItem, GROUP_IDS, GROUPS } from 'src/data/menu'
import type { ItemId } from 'src/data/menu'
import { IS_DEMO } from 'src/data/site'
import { useOrder } from './context'
import { DayPicker } from './DayPicker'
import { DemoNotice } from './DemoNotice'
import { Field } from './Field'
import { ICONS } from './icons'
import { buildMessage, getWhatsAppUrl } from './message'
import { QuantityControl } from './QuantityControl'
import { getTimes } from './slots'
import { useLeavingLines } from './useLeavingLines'
import { getHoursOn, readFields, validate } from './validation'
import type { FieldName, Method, OrderErrors } from './validation'

const FIELD_ORDER: ReadonlyArray<FieldName> = ['items', 'address', 'date', 'time', 'name', 'phone']
const METHODS: ReadonlyArray<Method> = ['pickup', 'delivery']

export const OrderSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const { lines, count, total, change } = useOrder()
  const shownLines = useLeavingLines(lines)
  const now = useTbilisiNow()
  const [method, setMethod] = useState<Method>('pickup')
  const [errors, setErrors] = useState<OrderErrors>({})
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isNoticeOpen, setIsNoticeOpen] = useState(false)

  const times = getTimes(date, now)
  const itemGroups = GROUP_IDS.map(group => ({
    id: group,
    label: t($ => $.menu.groups[group]),
    options: GROUPS[group].map(id => {
      const { photo, price } = getItem(id)
      return {
        value: id,
        label: t($ => $.items[id]),
        detail: formatPrice(price, locale),
        picture: photo && <AppImage name={photo} alt='' sizes='56px' className='h-10 w-14 shrink-0 rounded-md object-cover' />
      }
    })
  }))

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

  const clearError = (field: string) => setErrors(current => ({ ...current, [field]: undefined }))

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
    <section id='order' data-section className='relative overflow-clip'>
      <EdgePie filling='khachapuri' count={4} side='left' top='24%' />
      <div className='section page-width'>
        <div className='max-w-3xl'>
          <SliceTitle text={t($ => $.order.title)} />
          <p className='mt-4 max-w-[56ch] text-lead text-soft'>{t($ => $.order.lead)}</p>
        </div>

        <form noValidate onSubmit={submit} onInput={event => clearError((event.target as HTMLInputElement).name)} className='mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div>
            <h3 className='text-xl font-extrabold'>{t($ => $.order.items)}</h3>
            {shownLines.length === 0
              ? <p className='swap-in mt-3 text-soft'>{t($ => $.order.empty)}</p>
              : (
                <ul className='mt-1'>
                  {shownLines.map(({ id, quantity, isLeaving }) => (
                    <li key={id} data-open={!isLeaving} inert={isLeaving} className='fold fold-enter'>
                      <div>
                        <div className='menu-row'>
                          <div className='min-w-0 flex-1'>
                            <p className='font-semibold'>{t($ => $.items[id])}</p>
                            <p className='text-soft tabular-nums'><AnimatedPrice value={getItem(id).price * quantity} /></p>
                          </div>
                          <QuantityControl id={id} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            <Field id='order-items' label={t($ => $.order.addItem)} error={getError('items')} className='mt-6'>
              <Picker
                id='order-items'
                labelId='order-items-label'
                placeholder={t($ => $.order.choose)}
                groups={itemGroups}
                value=''
                onChange={value => change(value as ItemId, 1)}
                icon={ICONS.add}
                invalid={Boolean(getError('items'))}
                errorId={getError('items') && 'order-items-error'}
              />
            </Field>
            <Fold isOpen={count > 0}>
              <div className='pt-6'>
                <p className='flex items-baseline justify-between gap-4 text-2xl font-extrabold'>
                  <span>{t($ => $.order.total)}</span>
                  <span className='tabular-nums'><AnimatedPrice value={total} /></span>
                </p>
                <p className='mt-1 text-sm text-soft'>{t($ => $.order.totalNote)}</p>
              </div>
            </Fold>
          </div>

          <div className='grid content-start gap-5 sm:grid-cols-2'>
            <fieldset className='sm:col-span-2'>
              <legend className='mb-1.5 text-xl font-extrabold'>{t($ => $.order.method)}</legend>
              <div className='method-switch'>
                {METHODS.map(option => (
                  <label key={option} className='method-option'>
                    <input type='radio' name='method' value={option} checked={method === option} onChange={() => setMethod(option)} className='sr-only' />
                    {ICONS[option]}
                    {t($ => $.order[option])}
                  </label>
                ))}
              </div>
            </fieldset>
            <Fold isOpen={method === 'delivery'} className='fold-in-grid sm:col-span-2'>
              <Field id='order-address' label={t($ => $.order.address)} error={getError('address')} icon={ICONS.address}>
                <input {...getProps('address')} type='text' autoComplete='street-address' maxLength={200} />
              </Field>
            </Fold>
            <div className='sm:col-span-2'><DayPicker now={now} value={date} onChange={setDate} error={getError('date')} /></div>
            <Field id='order-time' label={t($ => $.order.time)} error={getError('time')} className='sm:col-span-2'>
              <Picker
                id='order-time'
                labelId='order-time-label'
                name='time'
                placeholder={t($ => $.order.chooseTime)}
                groups={[{ id: 'times', options: times.map(value => ({ value, label: value })) }]}
                value={time}
                onChange={value => { setTime(value); clearError('time') }}
                icon={ICONS.time}
                columns={4}
                invalid={Boolean(getError('time'))}
                errorId={getError('time') && 'order-time-error'}
              />
            </Field>
            <Field id='order-name' label={t($ => $.order.name)} error={getError('name')} icon={ICONS.name}>
              <input {...getProps('name')} type='text' autoComplete='name' maxLength={80} />
            </Field>
            <Field id='order-phone' label={t($ => $.order.phone)} error={getError('phone')} icon={ICONS.phone}>
              <input {...getProps('phone')} type='tel' autoComplete='tel' placeholder='5XX XX XX XX' maxLength={24} />
            </Field>
            <Field id='order-note' label={t($ => $.order.note)} className='sm:col-span-2'>
              <textarea id='order-note' name='note' rows={3} maxLength={500} className='field field-note' />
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
      </div>
      {isNoticeOpen && message && <DemoNotice message={message} onClose={() => setIsNoticeOpen(false)} />}
    </section>
  )
}
