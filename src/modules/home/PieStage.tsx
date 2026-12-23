import { useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { DURATION, EASE, gsap, MOTION_OK, useGSAP } from 'src/core/motion'
import { asset } from 'src/core/helpers/format'
import { getPieId } from 'src/data/menu'
import type { Filling, SizeId } from 'src/data/menu'

const RADIUS = 46
const REACH = 52
const GAP = 1.6
const SERVED_GAP = 7
/** Drawing units per centimetre, so both squares share one scale. */
const PER_CM = 80 / 33

const isRound = (size: SizeId) => size === '4' || size === '6' || size === '8'

const getSlice = (index: number, count: number) => {
  const step = 2 * Math.PI / count
  const start = index * step - Math.PI / 2
  const point = (angle: number, radius: number) => `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
  const gap = index === 0 ? SERVED_GAP : GAP
  return {
    path: `M0 0L${point(start, REACH)}A${REACH} ${REACH} 0 0 1 ${point(start + step, REACH)}Z`,
    offset: point(start + step / 2, gap)
  }
}

const RoundPie = ({ filling, count }: { filling: Filling; count: number }) => {
  const id = useId()
  return Array.from({ length: count }, (_, index) => {
    const { path, offset } = getSlice(index, count)
    return (
      <g key={index} className='pie-slice' transform={`translate(${offset})`}>
        <clipPath id={`${id}-${index}`}><path d={path} /></clipPath>
        <image href={asset(`images/${filling}-round-shade.webp`)} x={-RADIUS} y={-RADIUS} width={2 * RADIUS} height={2 * RADIUS} transform='translate(0.7 1.5)' clipPath={`url(#${id}-${index})`} />
        <image href={asset(`images/${filling}-round-1100.avif`)} x={-RADIUS} y={-RADIUS} width={2 * RADIUS} height={2 * RADIUS} clipPath={`url(#${id}-${index})`} />
      </g>
    )
  })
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
  const count = Number(size)
  const name = t($ => $.items[getPieId(filling, size)])

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      document.documentElement.classList.remove('is-uncut')
      const timeline = gsap.timeline()
      if (isRound(size)) {
        timeline
          .fromTo('.pie-knife', { scaleX: 0 }, { scaleX: 1, duration: DURATION.knife, ease: EASE.knife, stagger: 0.07 })
          .from('.pie-slice', { x: 0, y: 0, duration: DURATION.part, ease: EASE.part, stagger: 0.02 }, '-=0.12')
          .to('.pie-knife', { opacity: 0, duration: 0.2 }, '<')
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
            <RoundPie key={`${filling}${size}`} filling={filling} count={count} />
            {Array.from({ length: count / 2 }, (_, index) => (
              <g key={`${size}-${index}`} transform={`rotate(${index * 360 / count - 90})`}>
                <rect className='pie-knife fill-ground' x='-54' y='-0.35' width='108' height='0.7' />
              </g>
            ))}
          </>
        )
        : <SquarePie key={`${filling}${size}`} filling={filling} side={count} />}
    </svg>
  )
}
