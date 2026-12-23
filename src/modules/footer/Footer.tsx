import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { NeonLogo } from 'src/core/components/NeonLogo'
import { BUSINESS, DEVELOPER } from 'src/data/business'
import { IS_DEMO } from 'src/data/site'

const SOCIAL = [
  { name: 'Facebook', href: BUSINESS.links.facebook },
  { name: 'Instagram', href: BUSINESS.links.instagram },
  { name: 'Wolt', href: BUSINESS.links.wolt }
] as const

export const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer className='night overflow-clip'>
      <NeonLogo />
      <div className='page-width grid gap-8 pb-28 md:grid-cols-[1fr_auto] md:pb-14'>
        <div>
          <address className='not-italic'>
            {t($ => $.address)}<br />
            <a href={BUSINESS.phone.href} className='text-link inline-flex min-h-11 items-center'>{BUSINESS.phone.display}</a>
          </address>
        </div>
        <ul aria-label={t($ => $.footer.social)} className='flex flex-wrap gap-x-6'>
          {SOCIAL.map(({ name, href }) => <li key={name}><ExternalLink href={href} className='text-link inline-flex min-h-11 min-w-11 items-center'>{name}</ExternalLink></li>)}
        </ul>
        <div className='flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-line pt-6 text-sm md:col-span-2 md:pr-20'>
          {IS_DEMO && <p className='max-w-[62ch] text-soft'>{t($ => $.footer.demo)}</p>}
          <p className='flex items-center gap-3 font-semibold'>
            {t($ => $.footer.credit)}
            <ExternalLink href={DEVELOPER.linkedin} title='LinkedIn' className='linkedin'>
              <svg viewBox='0 0 24 24' aria-hidden className='size-5 fill-current'>
                <path d='M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM2.8 9.8h4.4V21H2.8zM9.9 9.8h4.2v1.6c.7-1.1 2-1.9 3.8-1.9 3.5 0 4.3 2.2 4.3 5.3V21h-4.4v-5.5c0-1.4-.2-2.6-1.7-2.6s-1.9 1.2-1.9 2.6V21H9.9z' />
              </svg>
              <span className='sr-only'>LinkedIn</span>
            </ExternalLink>
          </p>
        </div>
      </div>
    </footer>
  )
}
