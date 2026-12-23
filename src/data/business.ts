/** Opening and closing time in minutes from midnight, or null when closed. */
export type DayHours = readonly [open: number, close: number] | null

const at = (hours: number, minutes = 0) => hours * 60 + minutes

export const BUSINESS = {
  phone: { display: '558 28 27 65', international: '+995 558 28 27 65', href: 'tel:+995558282765' },
  whatsapp: '995558282765',
  geo: { lat: 41.7452073, lng: 44.7748923 },
  links: {
    maps: 'https://maps.app.goo.gl/VK7TSXRKaxtNLE2F6',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=41.7452073,44.7748923',
    facebook: 'https://www.facebook.com/p/%E1%83%9E%E1%83%A3%E1%83%A0%E1%83%98%E1%83%99%E1%83%9D-Puriko-61584555534313/',
    instagram: 'https://www.instagram.com/purikobakery/',
    wolt: 'https://wolt.com/ka/geo/tbilisi/restaurant/puriko'
  }
} as const

export const DEVELOPER = { linkedin: 'https://www.linkedin.com/in/gela-lomidze-b11b44206/' } as const

/** Indexed like Date.getDay(): Sunday is 0. Source: Google Maps, December 2026. */
export const HOURS: ReadonlyArray<DayHours> = [
  null,
  [at(9), at(20)],
  [at(9), at(20)],
  [at(9), at(20)],
  [at(9, 30), at(20)],
  [at(9), at(20)],
  [at(10), at(20)]
]

export const WEEK = [1, 2, 3, 4, 5, 6, 0] as const
export type Weekday = (typeof WEEK)[number]
