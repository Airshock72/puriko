import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppImage } from 'src/core/components/AppImage'
import { EdgePie } from 'src/core/components/EdgePie'
import { LocaleLink } from 'src/core/components/LocaleLink'
import { Price } from 'src/core/components/Price'
import { SliceTitle } from 'src/core/components/SliceTitle'
import { getItem, HIGHLIGHTS } from 'src/data/menu'
import type { ItemId } from 'src/data/menu'
import { QuantityControl } from 'src/modules/order/QuantityControl'

export const MenuSection = () => {
  const { t } = useTranslation()
  const [shown, setShown] = useState<ItemId>('kubdari')
  const { photo } = getItem(shown)

  return (
    <section id='menu' data-section className='relative overflow-clip'>
      <EdgePie filling='lobiani' count={4} side='right' top='10%' />
      <div className='section page-width'>
        <div className='max-w-3xl'>
          <SliceTitle text={t($ => $.menu.title)} />
          <p className='mt-4 max-w-[56ch] text-lead text-soft'>{t($ => $.menu.lead)}</p>
        </div>
        <div className='mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'>
          <div className='hidden lg:block'>
            <figure className='sticky top-28 bleed-left overflow-hidden rounded-r-3xl bg-panel'>
              {photo && <AppImage key={shown} name={photo} alt='' sizes='(min-width: 1024px) 60vw, 1px' className='knife-in h-[min(70svh,40rem)] w-full object-cover' />}
              <figcaption className='bleed-caption bg-panel py-4 font-semibold'>{t($ => $.items[shown])}</figcaption>
            </figure>
          </div>
          <ul>
            {HIGHLIGHTS.map(id => {
              const item = getItem(id)
              return (
                <li key={id} onPointerEnter={() => setShown(id)} onFocus={() => setShown(id)} className='menu-row'>
                  {item.photo && <AppImage name={item.photo} alt='' sizes='96px' className='h-16 w-20 shrink-0 rounded-lg object-cover lg:hidden' />}
                  <div className='menu-row-text min-w-0 flex-1'>
                    <h3 className='font-semibold'>{t($ => $.items[id])}</h3>
                    <Price id={id} className='mt-0.5 justify-start! text-lg' />
                  </div>
                  <QuantityControl id={id} />
                </li>
              )
            })}
          </ul>
        </div>
        <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-4'>
          <LocaleLink page='menu' className='button button-action'>{t($ => $.actions.fullMenu)}</LocaleLink>
          <p className='max-w-[52ch] text-sm text-soft'>{t($ => $.menu.note)}</p>
        </div>
      </div>
    </section>
  )
}
