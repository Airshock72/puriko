import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import { getPath, LOCALES, PAGES } from 'src/core/helpers/locale'
import type { Locale } from 'src/core/helpers/locale'
import { renderHead, renderSitemap } from 'src/core/seo'
import { SITE } from 'src/data/site'
import { routes } from 'src/router/routes'

interface BuiltFile { file: string; locale: Locale; head: string; body: string }

const basename = import.meta.env.BASE_URL

const renderBody = async (path: string) => {
  const handler = createStaticHandler(routes, { basename })
  const context = await handler.query(new Request(new URL(basename + path.slice(1), SITE.url)))
  if (context instanceof Response) throw new Error(`Unexpected redirect at ${path}`)
  return renderToString(<StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />)
}

export const renderFiles = async (): Promise<Array<BuiltFile>> => {
  const pages = PAGES.flatMap(page => LOCALES.map(async locale => {
    const path = getPath(page, locale)
    return { file: `${path.slice(1)}index.html`, locale, head: renderHead(page, locale), body: await renderBody(path) }
  }))
  const notFound = { file: '404.html', locale: 'ka' as const, head: renderHead(null, 'ka'), body: await renderBody('/404') }
  return [...await Promise.all(pages), notFound]
}

export { renderSitemap }
