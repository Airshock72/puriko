import { useTranslation } from 'react-i18next'
import { LocaleLink } from 'src/core/components/LocaleLink'
import { formatPrice } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { BUSINESS } from 'src/data/business'
import { useOrder } from './context'

/** On phones it is always there with Call and Order. On larger screens it appears once something is chosen. */
export const OrderBar = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const { count, total } = useOrder()
  return (
    <div className='order-bar' data-filled={count > 0}>
      <a href={BUSINESS.phone.href} className='button button-quiet md:hidden'>{t($ => $.actions.call)}</a>
      {count > 0 && <p className='hidden pl-3 font-semibold md:block'>{t($ => $.order.bar, { count })}</p>}
      <LocaleLink hash='order' className='button button-action flex-1'>
        {t($ => $.nav.order)}
        {count > 0 && <span className='tabular-nums'>{formatPrice(total, locale)}</span>}
      </LocaleLink>
    </div>
  )
}
