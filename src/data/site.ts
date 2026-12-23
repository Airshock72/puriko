export type SiteStatus = 'demo' | 'live'

interface Site {
  /** Controls the search indexing tag, the footer notice and what the order form does. */
  status: SiteStatus
  /** The public address, with a trailing slash. Its path is also the base of every asset and route. */
  url: string
}

export const SITE: Site = {
  status: 'demo',
  url: 'https://airshock72.github.io/puriko/'
}

export const IS_DEMO = SITE.status === 'demo'
