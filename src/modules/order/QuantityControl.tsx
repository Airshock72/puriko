import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import type { ItemId } from 'src/data/menu'
import { useOrder } from './context'

/** An "Add" button that becomes a stepper once the item is in the order. */
export const QuantityControl = ({ id, prominent = false }: { id: ItemId; prominent?: boolean }) => {
  const { t } = useTranslation()
  const { getQuantity, change } = useOrder()
  const quantity = getQuantity(id)
  const name = t($ => $.items[id])
  const root = useRef<HTMLDivElement>(null)
  const hadFocus = useRef(false)

  // The pressed button is replaced when the quantity crosses zero, so focus moves to its successor
  useEffect(() => {
    if (hadFocus.current) root.current?.querySelector<HTMLButtonElement>('[data-more]')?.focus({ preventScroll: true })
    hadFocus.current = false
  }, [quantity])

  const update = (by: number) => {
    hadFocus.current = quantity + by === 0 || quantity === 0
    change(id, by)
  }

  return (
    <div ref={root} className='shrink-0'>
      {quantity === 0
        ? (
          <button type='button' data-more onClick={() => update(1)} aria-label={t($ => $.actions.addNamed, { name })} className={prominent ? 'button button-action' : 'button button-quiet'}>
            {t($ => $.actions.add)}
          </button>
        )
        : (
          <div className='flex items-center rounded-full bg-action text-on-action'>
            <button type='button' onClick={() => update(-1)} aria-label={t($ => $.actions.less, { name })} className='grid size-11 place-items-center rounded-full text-xl font-semibold'>−</button>
            <span aria-live='polite' className='min-w-6 text-center font-extrabold tabular-nums'>{quantity}</span>
            <button type='button' data-more onClick={() => update(1)} aria-label={t($ => $.actions.more, { name })} className='grid size-11 place-items-center rounded-full text-xl font-semibold'>+</button>
          </div>
        )}
    </div>
  )
}
