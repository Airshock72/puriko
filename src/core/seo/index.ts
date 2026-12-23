import { getPath, LOCALES, PAGES } from 'src/core/helpers/locale'
import type { Locale, Page } from 'src/core/helpers/locale'
import { formatTime } from 'src/core/helpers/format'
import { I18N } from 'src/core/i18n'
import { BUSINESS, HOURS } from 'src/data/business'
import { IS_DEMO, SITE } from 'src/data/site'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const getUrl = (page: Page, locale: Locale) => SITE.url + getPath(page, locale).slice(1)

export const getMeta = (page: Page | null, locale: Locale) => {
  const { t } = I18N[locale]
  const key = page ?? 'notFound'
  return { title: t($ => $.seo[key].title), description: t($ => $.seo[key].description) }
}

const getStructuredData = (locale: Locale) => {
  const { t } = I18N[locale]
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${SITE.url}#bakery`,
    name: t($ => $.brand),
    url: getUrl('home', locale),
    telephone: BUSINESS.phone.international,
    image: [`${SITE.url}social.jpg`],
    address: { '@type': 'PostalAddress', streetAddress: locale === 'ka' ? 'ალიო მირცხულავას ქ. 6' : '6 Alio Mirtskhulava St', addressLocality: locale === 'ka' ? 'თბილისი' : 'Tbilisi', addressCountry: 'GE' },
    geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    openingHoursSpecification: HOURS.flatMap((hours, day) => hours
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[day], opens: formatTime(hours[0]), closes: formatTime(hours[1]) }]
      : []),
    hasMenu: getUrl('menu', locale),
    sameAs: [BUSINESS.links.facebook, BUSINESS.links.instagram, BUSINESS.links.wolt]
  }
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
    `<meta name="robots" content="${IS_DEMO || !page ? 'noindex, nofollow' : 'index, follow'}" />`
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
      `<meta property="og:image" content="${SITE.url}social.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      // "<" is escaped, so no text can close the script element
      `<script type="application/ld+json">${JSON.stringify(getStructuredData(locale)).replace(/</g, '\\u003c')}</script>`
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
