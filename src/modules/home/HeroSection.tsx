import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Price } from 'src/core/components/Price'
import { useSlidingThumb } from 'src/core/motion/useSlidingThumb'
import { getPieId, SIZES } from 'src/data/menu'
import type { Filling, SizeId } from 'src/data/menu'
import { QuantityControl } from 'src/modules/order/QuantityControl'
import { PieStage } from './PieStage'
import { SizeIcon } from './SizeIcon'

const FILLINGS: ReadonlyArray<Filling> = ['khachapuri', 'lobiani']

export const HeroSection = () => {
  const { t } = useTranslation()
  const [filling, setFilling] = useState<Filling>('khachapuri')
  const [size, setSize] = useState<SizeId>('6')
  const id = getPieId(filling, size)
  const fillings = useSlidingThumb<HTMLDivElement>(filling)
  const sizes = useSlidingThumb<HTMLDivElement>(size)
  const isSquare = size === '25' || size === '33'

  return (
    <section id='top' className='hero overflow-clip bg-panel'>
      <div className='page-width hero-grid'>
        <div className='hero-text'>
          <h1 className='text-hero font-extrabold text-balance whitespace-pre-line'>{t($ => $.hero.title)}</h1>
          <p className='mt-4 max-w-[46ch] text-lead'>{t($ => $.hero.lead)}</p>
        </div>

        <div className='hero-pie'><PieStage filling={filling} size={size} /></div>

        <div className='hero-controls'>
          <fieldset>
            <legend className='sr-only'>{t($ => $.hero.filling)}</legend>
            <div ref={fillings} className='thumb-line flex gap-6'>
              {FILLINGS.map(option => (
                <label key={option} className='filling-option'>
                  <input type='radio' name='filling' value={option} checked={filling === option} onChange={() => setFilling(option)} className='sr-only' />
                  {t($ => $.hero.fillings[option])}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className='mt-4'>
            <legend className='sr-only'>{t($ => $.hero.size)}</legend>
            <div ref={sizes} className='thumb-tile flex max-w-md gap-1.5'>
              {SIZES.map(option => (
                <label key={option} className='size-option'>
                  <input type='radio' name='size' value={option} checked={size === option} onChange={() => setSize(option)} className='sr-only' />
                  <SizeIcon size={option} />
                  <span className='font-extrabold'>{option}</span>
                  <span className='text-xs'>{t($ => option === '25' || option === '33' ? $.hero.cm : $.hero.pieces)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className='mt-3 min-h-12 max-w-md text-sm text-soft'>
            <span key={String(isSquare)} className='swap-in'>{t($ => isSquare ? $.hero.square : $.hero.round)}. {isSquare && t($ => $.hero.scale)}</span>
          </p>

          <div className='mt-2 flex max-w-md flex-wrap items-center justify-between gap-4'>
            <p aria-live='polite'>
              <span className='sr-only'>{t($ => $.items[id])}. </span>
              <Price id={id} className='text-price' />
            </p>
            <QuantityControl key={id} id={id} prominent />
          </div>
        </div>
      </div>
    </section>
  )
}
