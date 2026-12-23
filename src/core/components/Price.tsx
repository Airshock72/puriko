import { useTranslation } from 'react-i18next'
import { AnimatedPrice } from './AnimatedPrice'
import { formatPrice } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { getItem } from 'src/data/menu'
import type { ItemId } from 'src/data/menu'

export const Price = ({ id, className = '' }: { id: ItemId; className?: string }) => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  const { price, regular } = getItem(id)
  return (
    <span className={`inline-flex flex-wrap items-baseline justify-end gap-x-2 whitespace-nowrap tabular-nums ${className}`}>
      {regular && (
        <s key={regular} className='swap-in text-[0.72em] font-normal text-soft'>
          <span className='sr-only'>{t($ => $.price.before)} </span>
          {formatPrice(regular, locale)}
        </s>
      )}
      <span className='font-extrabold'>
        <span className='sr-only'>{t($ => $.price.now)} </span>
        <AnimatedPrice value={price} />
      </span>
    </span>
  )
}
