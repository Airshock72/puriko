import { getPath, LOCALES, PAGES } from 'src/core/helpers/locale'
import type { Locale, Page } from 'src/core/helpers/locale'
import { formatTime } from 'src/core/helpers/format'
import { I18N } from 'src/core/i18n'
import { BUSINESS, HOURS } from 'src/data/business'
import { INGREDIENTS } from 'src/data/ingredients'
import { getItem, GROUP_IDS, GROUPS, MENU } from 'src/data/menu'
import { IS_DEMO, SITE } from 'src/data/site'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const getUrl = (page: Page, locale: Locale) => SITE.url + getPath(page, locale).slice(1)

export const getMeta = (page: Page | null, locale: Locale) => {
  const { t } = I18N[locale]
  const key = page ?? 'notFound'
  return { title: t($ => $.seo[key].title), description: t($ => $.seo[key].description) }
}

const BAKERY_ID = `${SITE.url}#bakery`
const WEBSITE_ID = `${SITE.url}#website`

const getPriceRange = () => {
  const prices = Object.values(MENU).map(item => item.price)
  return `${Math.min(...prices)}–${Math.max(...prices)} GEL`
}

const getBakery = (locale: Locale) => {
  const { t } = I18N[locale]
  return {
    '@type': 'Bakery',
    '@id': BAKERY_ID,
    name: t($ => $.brand),
    alternateName: I18N[locale === 'ka' ? 'en' : 'ka'].t($ => $.brand),
    description: getMeta('home', locale).description,
    url: getUrl('home', locale),
    telephone: BUSINESS.phone.international,
    logo: `${SITE.url}icon-512.png`,
    image: ['social.jpg', 'images/khachapuri-imeruli-1600.avif', 'images/kubdari-1600.avif'].map(file => SITE.url + file),
    address: { '@type': 'PostalAddress', streetAddress: locale === 'ka' ? 'ალიო მირცხულავას ქ. 6' : '6 Alio Mirtskhulava St', addressLocality: locale === 'ka' ? 'თბილისი' : 'Tbilisi', addressCountry: 'GE' },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    hasMap: BUSINESS.links.maps,
    openingHoursSpecification: HOURS.flatMap((hours, day) => hours
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[day], opens: formatTime(hours[0]), closes: formatTime(hours[1]) }]
      : []),
    servesCuisine: locale === 'ka' ? 'ქართული' : 'Georgian',
    priceRange: getPriceRange(),
    currenciesAccepted: 'GEL',
    hasMenu: getUrl('menu', locale),
    sameAs: [BUSINESS.links.facebook, BUSINESS.links.instagram, BUSINESS.links.wolt]
  }
}

const getMenu = (locale: Locale) => {
  const { t } = I18N[locale]
  return {
    '@type': 'Menu',
    '@id': `${getUrl('menu', locale)}#menu`,
    name: t($ => $.menu.pageTitle),
    url: getUrl('menu', locale),
    inLanguage: locale,
    hasMenuSection: GROUP_IDS.map(group => ({
      '@type': 'MenuSection',
      name: t($ => $.menu.groups[group]),
      hasMenuItem: GROUPS[group].map(id => {
        const { photo, price } = getItem(id)
        const ingredients = INGREDIENTS[id]
        return {
          '@type': 'MenuItem',
          name: t($ => $.items[id]),
          ...(ingredients && { description: t($ => $.ingredients[ingredients]) }),
          ...(photo && { image: `${SITE.url}images/${photo}-960.avif` }),
          offers: { '@type': 'Offer', price: price.toFixed(2), priceCurrency: 'GEL' }
        }
      })
    }))
  }
}

/** Only facts that visitors can also see on the page. */
const getStructuredData = (page: Page, locale: Locale) => {
  const { t } = I18N[locale]
  const url = getUrl(page, locale)
  const { title, description } = getMeta(page, locale)
  const graph: Array<object> = [
    getBakery(locale),
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE.url, name: t($ => $.brand), inLanguage: LOCALES, about: { '@id': BAKERY_ID } },
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description, inLanguage: locale, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': BAKERY_ID } }
  ]
  if (page === 'menu') {
    graph.push(getMenu(locale), {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t($ => $.brand), item: getUrl('home', locale) },
        { '@type': 'ListItem', position: 2, name: t($ => $.menu.pageTitle), item: url }
      ]
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export const getAlternates = (page: Page) => [
  ...LOCALES.map(locale => ({ language: locale as string, href: getUrl(page, locale) })),
  { language: 'x-default', href: getUrl(page, 'ka') }
]

/** Everything that differs in the head of each built HTML file. A null page is the 404 page. */
export const renderHead = (page: Page | null, locale: Locale) => {
  const { title, description } = getMeta(page, locale)
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${IS_DEMO || !page ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`
  ]
  if (page) {
    const url = getUrl(page, locale)
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      ...getAlternates(page).map(({ language, href }) => `<link rel="alternate" hreflang="${language}" href="${href}" />`),
      '<meta property="og:type" content="website" />',
      `<meta property="og:site_name" content="${escape(I18N[locale].t($ => $.brand))}" />`,
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:locale" content="${locale === 'ka' ? 'ka_GE' : 'en_US'}" />`,
      `<meta property="og:locale:alternate" content="${locale === 'ka' ? 'en_US' : 'ka_GE'}" />`,
      `<meta property="og:image" content="${SITE.url}social.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${escape(title)}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      // "<" is escaped, so no text can close the script element
      `<script type="application/ld+json">${JSON.stringify(getStructuredData(page, locale)).replace(/</g, '\\u003c')}</script>`
    )
  }
  return tags.join('\n    ')
}

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap(page => LOCALES.map(locale => `  <url>
    <loc>${getUrl(page, locale)}</loc>
${getAlternates(page).map(({ language, href }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`).join('\n')}
  </url>`)).join('\n')}
</urlset>
`
