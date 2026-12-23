import { useEffect, useRef, useState } from 'react'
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
  const [isTouched, setIsTouched] = useState(false)
  const hadFocus = useRef(false)

  // The pressed button is replaced when the quantity crosses zero, so focus moves to its successor
  useEffect(() => {
    if (hadFocus.current) root.current?.querySelector<HTMLButtonElement>('[data-more]')?.focus({ preventScroll: true })
    hadFocus.current = false
  }, [quantity])

  const update = (by: number) => {
    hadFocus.current = quantity + by === 0 || quantity === 0
    setIsTouched(true)
    change(id, by)
  }

  return (
    <div ref={root} className='shrink-0'>
      {quantity === 0
        ? (
          <button type='button' data-more onClick={() => update(1)} aria-label={t($ => $.actions.addNamed, { name })} className={`button ${prominent ? 'button-action' : 'button-quiet'} ${isTouched ? 'pop-in' : ''}`}>
            {t($ => $.actions.add)}
          </button>
        )
        : (
          <div className={`stepper ${isTouched ? 'pop-in' : ''}`}>
            <button type='button' onClick={() => update(-1)} aria-label={t($ => $.actions.less, { name })} className='grid size-11 place-items-center rounded-full text-xl font-semibold'>−</button>
            <span aria-live='polite' className='min-w-6 text-center font-extrabold tabular-nums'><span key={quantity} className='count-in'>{quantity}</span></span>
            <button type='button' data-more onClick={() => update(1)} aria-label={t($ => $.actions.more, { name })} className='grid size-11 place-items-center rounded-full text-xl font-semibold'>+</button>
          </div>
        )}
    </div>
  )
}
