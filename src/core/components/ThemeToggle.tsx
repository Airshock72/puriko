import { useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'

const EVENT = 'puriko:theme'
const isDark = () => document.documentElement.dataset.theme === 'dark'
const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange)
  return () => window.removeEventListener(EVENT, onChange)
}

const toggle = () => {
  const next = isDark() ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#4b1824' : '#f3bdc8')
  try {
    localStorage.setItem('puriko-theme', next)
  } catch {
    // Storage can be blocked: the choice then lasts until the page closes
  }
  window.dispatchEvent(new Event(EVENT))
}

export const ThemeToggle = () => {
  const { t } = useTranslation()
  const dark = useSyncExternalStore(subscribe, isDark, () => false)
  return (
    <button type='button' onClick={toggle} aria-label={t($ => dark ? $.theme.light : $.theme.dark)} className='grid size-11 place-items-center rounded-full hover:bg-ink/10'>
      <svg viewBox='0 0 24 24' aria-hidden className='size-5'>
        <circle cx='12' cy='12' r='9' fill='none' stroke='currentColor' strokeWidth='2' />
        <path d='M12 3a9 9 0 0 1 0 18z' fill='currentColor' className='theme-half' />
      </svg>
    </button>
  )
}
