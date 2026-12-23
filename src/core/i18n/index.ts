import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import type { Locale } from 'src/core/helpers/locale'
import { en } from './en'
import { ka } from './ka'

const create = (locale: Locale) => {
  const instance = createInstance()
  void instance.use(initReactI18next).init({
    lng: locale,
    resources: { [locale]: { translation: locale === 'ka' ? ka : en } },
    interpolation: { escapeValue: false },
    initAsync: false
  })
  return instance
}

/** One ready instance per language, so the URL alone decides the language and rendering stays synchronous. */
export const I18N: Record<Locale, ReturnType<typeof create>> = { ka: create('ka'), en: create('en') }
