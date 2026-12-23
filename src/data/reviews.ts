import type { Locale } from 'src/core/helpers/locale'

interface Review { author: string; original: Locale; text: Record<Locale, string> }

/** Google reviews supplied as screenshots. The original wording is unchanged; the other language is a translation. */
export const REVIEWS: ReadonlyArray<Review> = [
  { author: 'irakli iremashvili', original: 'ka', text: { ka: 'კუბდარი და ხაჭაპურია ტოპ! ლობიანიც ტოპ!', en: 'The kubdari and khachapuri are top! The lobiani is top too!' } },
  { author: 'giorgi', original: 'en', text: { ka: 'ძალიან გემრიელი და ძალიან იაფი, კარგი ხარისხის ყველი, საუკეთესო ჰოთ დოგები და ძალიან სასიამოვნო გამოცდილება', en: 'very tasty and very cheap good quality cheese best hot dogs and a very nice experience' } },
  { author: 'Ga Ka', original: 'ka', text: { ka: 'ლობიანი ვიჩინით არის N 1', en: 'The lobiani with ham is No. 1' } }
]
