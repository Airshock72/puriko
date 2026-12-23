import { useTranslation } from 'react-i18next'
import { getWeekday } from 'src/core/helpers/clock'
import { useSlidingThumb } from 'src/core/motion/useSlidingThumb'
import type { Moment } from 'src/core/helpers/clock'
import { addDays, DAYS_AHEAD, getTimes } from './slots'

interface DayPickerProps { now: Moment | null; value: string; onChange: (date: string) => void; error?: string }

type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

/** The next two weeks as tiles. Days without any time left to choose cannot be picked. */
export const DayPicker = ({ now, value, onChange, error }: DayPickerProps) => {
  const { t } = useTranslation()
  const grid = useSlidingThumb<HTMLDivElement>(value)
  // Written out in the translations: browsers do not all have Georgian date names
  const formatDay = (date: string) =>
    `${t($ => $.visit.days[getWeekday(date)])}, ${Number(date.slice(8))} ${t($ => $.calendar.months[Number(date.slice(5, 7)) as Month])}`
  const days = Array.from({ length: DAYS_AHEAD }, (_, index) => {
    const date = now && addDays(now.date, index)
    return { index, date, isOpen: Boolean(date && getTimes(date, now).length > 0) }
  })
  const first = days.find(day => day.isOpen)

  return (
    <fieldset aria-describedby={error ? 'order-date-error' : undefined} className='min-w-0'>
      <legend className='sr-only'>{t($ => $.order.date)}</legend>
      <p className='mb-1.5 flex flex-wrap justify-between gap-x-4 font-semibold'>
        <span aria-hidden>{t($ => $.order.date)}</span>
        {value && <span key={value} className='swap-in text-brand'>{formatDay(value)}</span>}
      </p>
      <div ref={grid} className='day-grid thumb-tile' data-invalid={Boolean(error)}>
        {days.map(({ index, date, isOpen }) => date
          ? (
            <label key={date} className='day-option'>
              <input
                id={date === first?.date ? 'order-date' : undefined}
                type='radio'
                name='date'
                value={date}
                checked={value === date}
                disabled={!isOpen}
                onChange={() => onChange(date)}
                aria-label={formatDay(date)}
                className='sr-only'
              />
              <span aria-hidden className='text-xs'>{t($ => $.calendar.short[getWeekday(date)])}</span>
              <span aria-hidden className='text-lg leading-tight font-extrabold tabular-nums'>{Number(date.slice(8))}</span>
            </label>
          )
          : <span key={index} className='day-option' />)}
      </div>
      {error && <p id='order-date-error' className='swap-in mt-1.5 text-sm font-semibold text-danger'>{error}</p>}
    </fieldset>
  )
}
