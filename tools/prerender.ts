// Runs after both Vite builds: writes one complete HTML file per page and language, 404.html and sitemap.xml.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { SITE } from '../src/data/site.ts'

interface Bundle {
  renderFiles: () => Promise<Array<{ file: string; locale: string; head: string; body: string }>>
  renderSitemap: () => string
}

const bundle = await import(pathToFileURL(path.resolve('node_modules/.tmp/prerender/prerender.js')).href) as Bundle
const template = readFileSync('dist/index.html', 'utf8')
const base = new URL(SITE.url).pathname
const fontPreloads = readdirSync('dist/assets')
  .filter(name => /^firago-(400|800)-.*\.woff2$/.test(name))
  .map(name => `<link rel="preload" as="font" type="font/woff2" href="${base}assets/${name}" crossorigin />`)
const heroPreload = `<link rel="preload" as="image" type="image/avif" href="${base}images/khachapuri-round-1100.avif" fetchpriority="high" />`
for (const marker of ['<!--head-->', '<!--app-->']) {
  if (!template.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`)
}

for (const { file, locale, head, body } of await bundle.renderFiles()) {
  const target = path.join('dist', file)
  const hasHero = file === 'index.html' || file === 'en/index.html'
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(target, template
    .replace('<html lang="ka">', `<html lang="${locale}">`)
    .replace('<!--head-->', () => [...(hasHero ? [heroPreload] : []), ...fontPreloads, head].join('\n    '))
    .replace('<!--app-->', () => body))
  console.info(`${target} (${body.length} characters)`)
}
writeFileSync('dist/sitemap.xml', bundle.renderSitemap())
