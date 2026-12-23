import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { Logo } from 'src/core/components/Logo'
import { BUSINESS } from 'src/data/business'
import { IS_DEMO } from 'src/data/site'

const SOCIAL = [
  { name: 'Facebook', href: BUSINESS.links.facebook },
  { name: 'Instagram', href: BUSINESS.links.instagram },
  { name: 'Wolt', href: BUSINESS.links.wolt }
] as const

export const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer className='bg-panel'>
      <div className='page-width grid gap-8 pt-14 pb-28 md:grid-cols-[1fr_auto] md:pb-14'>
        <div>
          <Logo />
          <address className='mt-4 not-italic'>
            {t($ => $.address)}<br />
            <a href={BUSINESS.phone.href} className='text-link inline-flex min-h-11 items-center'>{BUSINESS.phone.display}</a>
          </address>
        </div>
        <ul aria-label={t($ => $.footer.social)} className='flex flex-wrap gap-x-6'>
          {SOCIAL.map(({ name, href }) => <li key={name}><ExternalLink href={href} className='text-link inline-flex min-h-11 min-w-11 items-center'>{name}</ExternalLink></li>)}
        </ul>
        <div className='space-y-2 text-sm md:col-span-2'>
          {IS_DEMO && <p className='max-w-[70ch] font-semibold'>{t($ => $.footer.demo)}</p>}
          <p>{t($ => $.footer.credit)}</p>
        </div>
      </div>
    </footer>
  )
}
