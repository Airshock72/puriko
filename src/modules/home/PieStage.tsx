import { useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { DURATION, EASE, gsap, MOTION_OK, useGSAP } from 'src/core/motion'
import { asset } from 'src/core/helpers/format'
import { getSlice } from 'src/core/helpers/slices'
import { getPieId } from 'src/data/menu'
import type { Filling, SizeId } from 'src/data/menu'

const RADIUS = 46
/** Half the length of a knife line: it runs just past the crust on both sides. */
const KNIFE = 49
/** Half the length of a neon ray: from the pie to beyond the edges of any screen. */
const RAY = 320
const GAP = 1.6
const SERVED_GAP = 7
/** Drawing units per centimetre, so both squares share one scale. */
const PER_CM = 80 / 33

const isRound = (size: SizeId) => size === '4' || size === '6' || size === '8'

const RoundPie = ({ filling, count }: { filling: Filling; count: number }) => {
  const id = useId()
  const slices = Array.from({ length: count }, (_, index) => ({ ...getSlice(index, count, index === 0 ? SERVED_GAP : GAP), clip: `${id}-${index}` }))
  const image = { x: -RADIUS, y: -RADIUS, width: 2 * RADIUS, height: 2 * RADIUS }
  // All shadows lie under all slices, so no slice throws a shadow over its neighbour
  return (
    <>
      {slices.map(({ path, clip }) => <clipPath key={clip} id={clip}><path d={path} /></clipPath>)}
      {slices.map(({ offset, clip }) => (
        <g key={clip} className='pie-shade' transform={`translate(${offset})`}>
          <image href={asset(`images/${filling}-round-shade.webp`)} {...image} transform='translate(0.7 1.5)' clipPath={`url(#${clip})`} />
        </g>
      ))}
      {slices.map(({ offset, clip }) => (
        <g key={clip} className='pie-slice' transform={`translate(${offset})`}>
          <image href={asset(`images/${filling}-round-1100.avif`)} {...image} clipPath={`url(#${clip})`} />
        </g>
      ))}
    </>
  )
}

const SquarePie = ({ filling, side }: { filling: Filling; side: number }) => {
  const { t } = useTranslation()
  const size = side * PER_CM
  const half = size / 2
  const image = side === 33 ? 'square-33' : `${filling}-25`
  return (
    <>
      <rect x='-40' y='-40' width='80' height='80' rx='4' className='fill-none stroke-ink/40' strokeWidth='0.4' strokeDasharray='1.6 1.6' />
      <g className='pie-whole'>
        <rect x={-half + 0.8} y={-half + 1.8} width={size} height={size} rx='5' className='fill-shade' />
        <image href={asset(`images/${image}-1100.avif`)} x={-half} y={-half} width={size} height={size} />
      </g>
      <g className='pie-measure fill-ink stroke-ink' strokeWidth='0.5'>
        <path d={`M${-half} 46H${half}M${-half} 44.5V47.5M${half} 44.5V47.5`} />
        <text x='0' y='52.6' textAnchor='middle' className='stroke-none text-[5px] font-semibold'>{side} {t($ => $.hero.cm)}</text>
      </g>
    </>
  )
}

export const PieStage = ({ filling, size }: { filling: Filling; size: SizeId }) => {
  const { t } = useTranslation()
  const stage = useRef<SVGSVGElement>(null)
  const isFirst = useRef(true)
  const count = Number(size)
  const name = t($ => $.items[getPieId(filling, size)])

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      document.documentElement.classList.remove('is-uncut')
      const timeline = gsap.timeline()
      // The new pie turns into place. Not on the first load, where it must be visible at once
      if (!isFirst.current) gsap.from('.pie-body', { rotation: -24, scale: 0.88, svgOrigin: '0 0', duration: DURATION.part, ease: EASE.settle })
      isFirst.current = false
      if (isRound(size)) {
        timeline
          .fromTo('.pie-ray', { attr: { x: 0, width: 0 }, opacity: 0.9 }, { attr: { x: -RAY, width: 2 * RAY }, duration: 0.7, ease: EASE.settle, stagger: 0.07 }, 0)
          .to('.pie-ray', { opacity: 0, duration: 0.9, ease: 'power1.in' }, 0.45)
          .fromTo('.pie-knife', { attr: { width: 0 }, opacity: 1 }, { attr: { width: 2 * KNIFE }, duration: DURATION.knife, ease: EASE.knife, stagger: 0.07 }, 0)
          .addLabel('part', '-=0.12')
          .from('.pie-shade', { x: 0, y: 0, duration: DURATION.part, ease: EASE.part, stagger: 0.02 }, 'part')
          .from('.pie-slice', { x: 0, y: 0, duration: DURATION.part, ease: EASE.part, stagger: 0.02 }, 'part')
          .to('.pie-knife', { opacity: 0, duration: 0.2 }, 'part')
      } else {
        timeline
          .from('.pie-whole', { scale: 0.86, transformOrigin: '50% 50%', duration: DURATION.part, ease: EASE.part })
          .from('.pie-measure', { opacity: 0, duration: 0.3 }, '-=0.3')
      }
    })
  }, { scope: stage, dependencies: [filling, size], revertOnUpdate: true })

  return (
    <svg
      ref={stage}
      viewBox='-55 -55 110 110'
      role='img'
      aria-label={isRound(size) ? t($ => $.hero.pictureRound, { name, count }) : t($ => $.hero.pictureSquare, { name })}
      className='block w-full overflow-visible'
    >
      {isRound(size)
        ? (
          <>
            {Array.from({ length: count / 2 }, (_, index) => (
              <g key={`${size}-${index}`} transform={`rotate(${index * 360 / count - 90})`}>
                <rect className='pie-ray' x={-RAY} y='-0.25' width={2 * RAY} height='0.5' />
              </g>
            ))}
            <g className='pie-body'><RoundPie key={`${filling}${size}`} filling={filling} count={count} /></g>
            {Array.from({ length: count / 2 }, (_, index) => (
              <g key={`${size}-${index}`} transform={`rotate(${index * 360 / count - 90})`}>
                <rect className='pie-knife fill-ground' x={-KNIFE} y='-0.35' width={2 * KNIFE} height='0.7' />
              </g>
            ))}
          </>
        )
        : <SquarePie key={`${filling}${size}`} filling={filling} side={count} />}
    </svg>
  )
}
