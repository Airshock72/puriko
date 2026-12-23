import { useTranslation } from 'react-i18next'
import { EdgePie } from 'src/core/components/EdgePie'
import { ExternalLink } from 'src/core/components/ExternalLink'
import { SliceTitle } from 'src/core/components/SliceTitle'
import { useLocale } from 'src/core/helpers/useLocale'
import { BUSINESS } from 'src/data/business'
import { REVIEWS } from 'src/data/reviews'

export const ReviewsSection = () => {
  const { t } = useTranslation()
  const { locale } = useLocale()
  return (
    <section id='reviews' data-section className='relative overflow-clip'>
      <EdgePie filling='lobiani' count={8} side='right' top='22%' />
      <div className='section page-width'>
        <SliceTitle text={t($ => $.reviews.title)} />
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
      </div>
    </section>
  )
}
