import { useSyncExternalStore } from 'react'
import type { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { MOTION_OK } from 'src/core/motion'

const EVENT = 'puriko:theme'
const isDark = () => document.documentElement.dataset.theme === 'dark'
const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange)
  return () => window.removeEventListener(EVENT, onChange)
}

const apply = (next: 'light' | 'dark') => {
  document.documentElement.dataset.theme = next
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#4b1824' : '#f3bdc8')
  try {
    localStorage.setItem('puriko-theme', next)
  } catch {
    // Storage can be blocked: the choice then lasts until the page closes
  }
  window.dispatchEvent(new Event(EVENT))
}

/** The new theme spreads over the page in a circle that starts at the button. */
const toggle = (event: MouseEvent<HTMLButtonElement>) => {
  const next = isDark() ? 'light' : 'dark'
  const root = document.documentElement
  if (!('startViewTransition' in document) || !window.matchMedia(MOTION_OK).matches) {
    apply(next)
    return
  }
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  root.style.setProperty('--wave-x', `${x}px`)
  root.style.setProperty('--wave-y', `${y}px`)
  root.style.setProperty('--wave-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`)
  root.classList.add('theme-wave')
  void document.startViewTransition(() => apply(next)).finished.finally(() => root.classList.remove('theme-wave'))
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
