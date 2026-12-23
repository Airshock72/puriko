import { useTranslation } from 'react-i18next'
import { AppImage } from 'src/core/components/AppImage'
import { LocaleLink } from 'src/core/components/LocaleLink'
import { Price } from 'src/core/components/Price'
import { INGREDIENTS } from 'src/data/ingredients'
import { getItem, GROUP_IDS, GROUPS } from 'src/data/menu'
import { QuantityControl } from 'src/modules/order/QuantityControl'

export const MenuPage = () => {
  const { t } = useTranslation()
  return (
    <>
      <div className='bg-panel'>
        <div className='page-width pt-28 pb-10'>
          <LocaleLink hash='menu' className='text-link inline-flex min-h-11 items-center'>{t($ => $.menu.back)}</LocaleLink>
          <h1 className='mt-2 text-title font-extrabold'>{t($ => $.menu.pageTitle)}</h1>
          <p className='mt-3 text-lead'>{t($ => $.menu.pageLead)}</p>
          <nav aria-label={t($ => $.menu.pageTitle)} className='mt-6'>
            <ul className='flex flex-wrap gap-2'>
              {GROUP_IDS.map(group => <li key={group}><a href={`#${group}`} className='button button-quiet'>{t($ => $.menu.groups[group])}</a></li>)}
            </ul>
          </nav>
        </div>
      </div>
      <div className='page-width pb-24'>
        {GROUP_IDS.map(group => (
          <section key={group} id={group} data-section className='grid gap-x-12 gap-y-4 pt-16 lg:grid-cols-[16rem_1fr]'>
            <h2 className='text-2xl font-extrabold lg:sticky lg:top-28 lg:self-start'>{t($ => $.menu.groups[group])}</h2>
            <ul className={group === 'drinks' ? 'grid gap-x-12 md:grid-cols-2' : ''}>
              {GROUPS[group].map(id => {
                const { photo } = getItem(id)
                const ingredients = INGREDIENTS[id]
                return (
                  <li key={id} className='menu-row flex-wrap sm:flex-nowrap'>
                    {photo && <AppImage name={photo} alt='' sizes='(min-width: 640px) 160px, 96px' className='h-16 w-24 shrink-0 self-start rounded-lg object-cover sm:h-24 sm:w-40' />}
                    <div className='min-w-0 flex-1'>
                      <h3 className='font-semibold'>{t($ => $.items[id])}</h3>
                      {ingredients && <p className='mt-1 max-w-[62ch] text-sm text-soft'>{t($ => $.ingredients[ingredients])}</p>}
                    </div>
                    <div className='flex w-full items-center justify-between gap-4 sm:w-auto sm:flex-col sm:items-end lg:flex-row lg:items-center'>
                      <Price id={id} className='text-lg' />
                      <QuantityControl id={id} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
        <p className='mt-12 max-w-[60ch] text-sm text-soft'>{t($ => $.menu.note)}</p>
        <LocaleLink hash='order' className='button button-action mt-6'>{t($ => $.actions.goToOrder)}</LocaleLink>
      </div>
    </>
  )
}
