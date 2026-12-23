import { useTranslation } from 'react-i18next'
import { LocaleLink } from 'src/core/components/LocaleLink'

export const NotFoundPage = () => {
  const { t } = useTranslation()
  return (
    <section className='bg-panel'>
      <div className='page-width grid min-h-[80svh] content-center py-28'>
        <h1 className='max-w-[16ch] text-hero font-extrabold text-balance'>{t($ => $.notFound.title)}</h1>
        <p className='mt-4 max-w-[46ch] text-lead'>{t($ => $.notFound.text)}</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <LocaleLink className='button button-action'>{t($ => $.notFound.home)}</LocaleLink>
          <LocaleLink page='menu' className='button button-quiet'>{t($ => $.notFound.menu)}</LocaleLink>
        </div>
      </div>
    </section>
  )
}
