import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { getPath, LOCALES } from 'src/core/helpers/locale'
import { useLocale } from 'src/core/helpers/useLocale'

const NAMES = { ka: { short: 'ქარ', full: 'ქართული' }, en: { short: 'EN', full: 'English' } } as const

export const LanguageSwitch = () => {
  const { t } = useTranslation()
  const { locale, page } = useLocale()
  return (
    <div role='group' aria-label={t($ => $.language.label)} className='flex rounded-full bg-ink/10'>
      {LOCALES.map(option => (
        <Link
          key={option}
          to={getPath(page ?? 'home', option)}
          state={{ keepPlace: true }}
          replace={option === locale}
          viewTransition={option !== locale}
          lang={option}
          hrefLang={option}
          aria-label={NAMES[option].full}
          aria-current={option === locale ? 'true' : undefined}
          className='relative grid h-11 min-w-11 place-items-center px-2 text-sm font-semibold'
        >
          {option === locale && <span aria-hidden className='language-thumb absolute inset-1 rounded-full bg-ground' />}
          <span className='relative'>{NAMES[option].short}</span>
        </Link>
      ))}
    </div>
  )
}
