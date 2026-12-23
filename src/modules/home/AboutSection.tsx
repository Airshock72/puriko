import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { gsap, MOTION_OK, useGSAP } from 'src/core/motion'
import { asset } from 'src/core/helpers/format'

const HALVES = ['left', 'right'] as const

export const AboutSection = () => {
  const { t } = useTranslation()
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.cut-photo', start: 'top 95%', end: 'top 25%', scrub: 0.4 } })
        .from('.cut-left', { xPercent: -7, yPercent: 5 }, 0)
        .from('.cut-right', { xPercent: 7, yPercent: -5 }, 0)
    })
  }, { scope: section })

  return (
    <section ref={section} id='about' data-section className='overflow-clip bg-panel'>
      <div className='page-width section grid items-center gap-12 md:grid-cols-[1fr_minmax(0,26rem)] lg:gap-24'>
        <div className='max-w-[58ch]'>
          <h2 className='text-title font-extrabold text-balance'>{t($ => $.about.title)}</h2>
          <div className='mt-6 space-y-5 text-lead'>
            <p>{t($ => $.about.p1)}</p>
            <p>{t($ => $.about.p2)}</p>
            <p>{t($ => $.about.p3)}</p>
          </div>
        </div>
        <div className='cut-photo relative mx-auto aspect-[4/5] w-full max-w-sm md:max-w-none'>
          {HALVES.map((half, index) => (
            <img
              key={half}
              src={asset('images/khabizgina-cheese-pull-540.avif')}
              width={541}
              height={960}
              loading='lazy'
              decoding='async'
              alt={index === 0 ? t($ => $.about.photo) : ''}
              className={`cut-half cut-${half}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
