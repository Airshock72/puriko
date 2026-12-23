import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { useLocale } from 'src/core/helpers/useLocale'
import { BUSINESS } from 'src/data/business'
import { REVIEWS } from 'src/data/reviews'

export const ReviewsSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  return (
    <section id='reviews' data-section className='section page-width'>
      <h2 className='text-title font-extrabold'>{t($ => $.reviews.title)}</h2>
      <ul className='mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2'>
        {REVIEWS.map(({ author, original, text }, index) => (
          <li key={author} className={index === 1 ? 'md:row-span-2 md:pt-16' : ''}>
            <figure>
              <blockquote className='text-quote font-semibold text-pretty'>{text[locale]}</blockquote>
              <figcaption className='mt-4 text-soft'>
                <span className='font-semibold text-ink'>{author}</span>
                {original !== locale && <span className='block text-sm'>{t($ => $.reviews.translated)}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className='mt-12 text-soft'>
        {t($ => $.reviews.ratings)}. <ExternalLink href={BUSINESS.links.maps} className='text-link'>Google Maps</ExternalLink>
      </p>
    </section>
  )
}
