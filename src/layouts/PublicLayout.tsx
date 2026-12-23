import { useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Outlet } from 'react-router-dom'
import { BackToTop } from 'src/core/components/BackToTop'
import { useLocale } from 'src/core/helpers/useLocale'
import { I18N } from 'src/core/i18n'
import { watchPageHeight } from 'src/core/motion'
import { Footer } from 'src/modules/footer/Footer'
import { Header } from 'src/modules/header/Header'
import { OrderBar } from 'src/modules/order/OrderBar'
import { OrderProvider } from 'src/modules/order/OrderProvider'
import { usePageChange } from './usePageChange'

export const PublicLayout = () => {
  const { locale } = useLocale()
  const { t } = I18N[locale]
  usePageChange()
  useEffect(watchPageHeight, [])
  return (
    <I18nextProvider i18n={I18N[locale]}>
      <OrderProvider>
        <a href='#content' className='skip-link'>{t($ => $.nav.skip)}</a>
        <Header />
        <main id='content' tabIndex={-1} className='outline-none'><Outlet /></main>
        <Footer />
        <OrderBar />
        <BackToTop />
        <p role='status' className='sr-only'>{t($ => $.language.changed)}</p>
      </OrderProvider>
    </I18nextProvider>
  )
}
