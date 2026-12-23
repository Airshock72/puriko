import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { SliceTitle } from 'src/core/components/SliceTitle'
import { isOpenAt } from 'src/core/helpers/clock'
import { formatTime } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { useTbilisiNow } from 'src/core/helpers/useTbilisiNow'
import { DURATION, EASE, gsap, MOTION_OK, useGSAP } from 'src/core/motion'
import { BUSINESS, HOURS, WEEK } from 'src/data/business'

const DAY_START = 9 * 60
const DAY_LENGTH = 11 * 60
const toPercent = (minutes: number) => `${(minutes - DAY_START) / DAY_LENGTH * 100}%`

export const VisitSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const now = useTbilisiNow()
  const section = useRef<HTMLElement>(null)
  const isOpen = now !== null && isOpenAt(now)
  const closing = now ? HOURS[now.weekday]?.[1] : undefined

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.hours-bar', { scaleX: 0, transformOrigin: '0 50%', duration: DURATION.settle, ease: EASE.settle, stagger: 0.06, scrollTrigger: { trigger: '.hours', start: 'top 80%', once: true } })
    })
  }, { scope: section })

  return (
    <section ref={section} id='visit' data-section className='night relative overflow-clip'>
      <div className='page-width section grid gap-12 lg:grid-cols-2 lg:gap-20'>
        <div>
          <SliceTitle text={t($ => $.visit.title)} />
          <address className='mt-4 text-lead not-italic'>
            {t($ => $.address)}<br />
            <a href={BUSINESS.phone.href} className='text-link'>{BUSINESS.phone.display}</a>
          </address>
          <div className='mt-6 flex flex-wrap gap-3'>
            <ExternalLink href={BUSINESS.links.directions} className='button button-action'>{t($ => $.actions.directions)}</ExternalLink>
            <a href={BUSINESS.phone.href} className='button button-quiet'>{t($ => $.actions.call)}</a>
          </div>

          <div className='mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
            <h3 className='text-xl font-extrabold'>{t($ => $.visit.hours)}</h3>
            <p data-open={isOpen} className={`neon-sign ${now ? '' : 'invisible'}`}>
              {now && (isOpen && closing ? t($ => $.visit.openNow, { time: formatTime(closing) }) : t($ => $.visit.closedNow))}
            </p>
          </div>
          <dl className='hours mt-3'>
            {WEEK.map(day => {
              const hours = HOURS[day]
              return (
                <div key={day} data-today={now?.weekday === day} className={`hours-row ${now?.weekday === day ? 'font-extrabold' : ''}`}>
                  <dt>{t($ => $.visit.days[day])}</dt>
                  <dd className='contents'>
                    <span aria-hidden className='relative h-1.5 rounded-full bg-ink/10'>
                      {hours && <span className='hours-bar absolute inset-y-0 rounded-full' style={{ left: toPercent(hours[0]), right: `calc(100% - ${toPercent(hours[1])})` }} />}
                    </span>
                    <span className='text-right tabular-nums'>{hours ? `${formatTime(hours[0])}–${formatTime(hours[1])}` : t($ => $.visit.closed)}</span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>

        <div className='flex flex-col gap-6'>
          <iframe
            title={t($ => $.visit.map)}
            src={`https://www.google.com/maps?q=${BUSINESS.geo.lat},${BUSINESS.geo.lng}&z=16&hl=${locale}&output=embed`}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
            className='bleed-right min-h-80 flex-1 rounded-3xl border-0 bg-panel'
          />
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div>
              <h3 className='text-xl font-extrabold'>{t($ => $.visit.wolt)}</h3>
              <p className='mt-1 max-w-[44ch] text-soft'>{t($ => $.visit.woltText)}</p>
            </div>
            <ExternalLink href={BUSINESS.links.wolt} className='button button-quiet'>{t($ => $.visit.woltLink)}</ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}
