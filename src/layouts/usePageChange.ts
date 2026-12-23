import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { getAlternates, getMeta, getUrl } from 'src/core/seo'
import { useLocale } from 'src/core/helpers/useLocale'

interface Place { id: string; top: number }

/** The section at the top of the screen and how far it has scrolled, so a language change can return to it. */
const getPlace = (): Place | null => {
  const section = [...document.querySelectorAll('[data-section]')].findLast(element => element.getBoundingClientRect().top <= 120)
  return section ? { id: section.id, top: section.getBoundingClientRect().top } : null
}

const updateHead = (locale: ReturnType<typeof useLocale>['locale'], page: ReturnType<typeof useLocale>['page']) => {
  const { title, description } = getMeta(page, locale)
  document.documentElement.lang = locale
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  if (!page) return
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', getUrl(page, locale))
  for (const { language, href } of getAlternates(page)) {
    document.querySelector(`link[hreflang="${language}"]`)?.setAttribute('href', href)
  }
}

export const usePageChange = () => {
  const { hash, key, state } = useLocation() as { hash: string; key: string; state: { keepPlace?: boolean } | null }
  const navigation = useNavigationType()
  const { locale, page } = useLocale()
  const place = useRef<Place | null>(null)
  const isFirst = useRef(true)

  useLayoutEffect(() => {
    updateHead(locale, page)
  }, [locale, page])

  useLayoutEffect(() => {
    const save = () => { place.current = getPlace() }
    save()
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  useLayoutEffect(() => {
    const wasFirst = isFirst.current
    isFirst.current = false
    if (state?.keepPlace && !wasFirst) {
      const section = place.current && document.getElementById(place.current.id)
      if (section && place.current) window.scrollBy({ top: section.getBoundingClientRect().top - place.current.top, behavior: 'instant' })
      return
    }
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    if (!wasFirst && navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key, hash, state, navigation])
}
