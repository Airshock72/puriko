import type { Locale } from './locale'

export const formatPrice = (value: number, locale: Locale) => {
  const text = value.toFixed(2)
  return `${locale === 'ka' ? text.replace('.', ',') : text} ₾`
}

export const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
