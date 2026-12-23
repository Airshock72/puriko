import { useRef } from 'react'
import { asset } from 'src/core/helpers/format'
import { gsap, MOTION_OK, useGSAP } from 'src/core/motion'

/** A small khachapuri that rolls across the whole screen with the scroll and leaves a neon line on the section border. */
export const RollingLine = ({ reversed = false }: { reversed?: boolean }) => {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const getTurn = () => {
        const pie = root.current?.querySelector<HTMLElement>('.rolling-pie')
        return pie ? window.innerWidth / (Math.PI * pie.offsetWidth) * 360 : 0
      }
      gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: root.current, start: 'top 98%', end: 'top 25%', scrub: 0.5, invalidateOnRefresh: true } })
        .fromTo('.rolling-track', { xPercent: -100 }, { xPercent: 0 }, 0)
        .fromTo('.rolling-pie', { rotation: 0 }, { rotation: getTurn }, 0)
    })
  }, { scope: root })

  return (
    <div ref={root} aria-hidden className={`rolling-line ${reversed ? '-scale-x-100' : ''}`}>
      <div className='rolling-track'>
        <span className='rolling-glow' />
        <img src={asset('images/khachapuri-round-640.avif')} alt='' width={640} height={640} loading='lazy' decoding='async' className='rolling-pie' />
      </div>
    </div>
  )
}
