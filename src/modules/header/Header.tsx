import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitch } from 'src/core/components/LanguageSwitch'
import { LocaleLink } from 'src/core/components/LocaleLink'
import { Logo } from 'src/core/components/Logo'
import { ThemeToggle } from 'src/core/components/ThemeToggle'

const SECTIONS = ['menu', 'about', 'visit'] as const

export const Header = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className='site-header' data-scrolled={isScrolled}>
      <div className='page-width flex h-18 items-center gap-1 sm:gap-4'>
        <LocaleLink hash='top' aria-label={t($ => $.nav.home)} className='grid min-h-11 place-items-center'><Logo /></LocaleLink>
        <nav id='site-nav' aria-label={t($ => $.nav.label)} data-open={isOpen} className='site-nav'>
          {[...SECTIONS, 'order' as const].map(section => (
            <LocaleLink key={section} hash={section} onClick={() => setIsOpen(false)} className={section === 'order' ? 'button button-action' : 'nav-link'}>
              {t($ => $.nav[section])}
              {section !== 'order' && <span aria-hidden className='nav-line' />}
            </LocaleLink>
          ))}
        </nav>
        <div className='ml-auto flex items-center sm:gap-1 md:ml-0'>
          <LanguageSwitch />
          <ThemeToggle />
          <button
            ref={toggle}
            type='button'
            aria-expanded={isOpen}
            aria-controls='site-nav'
            aria-label={t($ => isOpen ? $.nav.close : $.nav.open)}
            onClick={() => setIsOpen(open => !open)}
            className='grid size-11 place-items-center rounded-full hover:bg-ink/10 md:hidden'
          >
            <svg viewBox='0 0 24 24' aria-hidden className='menu-icon size-6 stroke-current' strokeWidth='2.2' strokeLinecap='round'>
              <path d='M3 7h18' /><path d='M3 12h18' /><path d='M3 17h18' />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
