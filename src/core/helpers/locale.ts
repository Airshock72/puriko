export type Locale = 'ka' | 'en'
export type Page = 'home' | 'menu'

export const LOCALES: ReadonlyArray<Locale> = ['ka', 'en']
export const PAGES: ReadonlyArray<Page> = ['home', 'menu']

/** The route inside the site, for example '/en/menu/'. */
export const getPath = (page: Page, locale: Locale) => `${locale === 'en' ? '/en' : ''}${page === 'menu' ? '/menu' : ''}/`

export const getLocale = (pathname: string): Locale => /^\/en(\/|$)/.test(pathname) ? 'en' : 'ka'

export const getPage = (pathname: string): Page | null => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return PAGES.find(page => LOCALES.some(locale => getPath(page, locale) === path)) ?? null
}
