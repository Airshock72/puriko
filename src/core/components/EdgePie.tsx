import { useId, useRef } from 'react'
import type { CSSProperties } from 'react'
import { asset } from 'src/core/helpers/format'
import { getSlice } from 'src/core/helpers/slices'
import { DURATION, EASE, gsap, MOTION_OK, useGSAP } from 'src/core/motion'
import type { Filling } from 'src/data/menu'

const RADIUS = 46
const GAP = 3
const IMAGE = { x: -RADIUS, y: -RADIUS, width: 2 * RADIUS, height: 2 * RADIUS }

interface EdgePieProps {
  filling: Filling
  count: 4 | 6 | 8
  side: 'left' | 'right'
  /** Distance from the top of the section on wide screens. */
  top?: string
}

/** A pie half outside the screen, in the space beside the content. It turns with the scroll and is cut when it appears. */
export const EdgePie = ({ filling, count, side, top = '18%' }: EdgePieProps) => {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const slices = Array.from({ length: count }, (_, index) => ({ ...getSlice(index, count, GAP), clip: `${id}-${index}` }))

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const turn = side === 'left' ? 1 : -1
      gsap.fromTo('.edge-turn', { rotation: -50 * turn, y: 60 }, {
        rotation: 50 * turn, y: -60, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      })
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%', once: true } })
        .from('.edge-ring', { strokeDashoffset: 1, duration: 1.4, ease: EASE.knife })
        .from('.edge-slice', { x: 0, y: 0, duration: DURATION.part, ease: EASE.part, stagger: 0.04 }, 0.5)
    })
  }, { scope: root })

  return (
    <div ref={root} aria-hidden data-side={side} className='edge-pie' style={{ '--edge-top': top } as CSSProperties}>
      <svg viewBox='-60 -60 120 120' className='edge-turn block w-full overflow-visible'>
        {slices.map(({ path, clip }) => <clipPath key={clip} id={clip}><path d={path} /></clipPath>)}
        <circle r='56' pathLength='1' className='edge-ring edge-ring-halo' />
        <circle r='56' pathLength='1' className='edge-ring' />
        {slices.map(({ offset, clip }) => (
          <g key={clip} className='edge-slice' transform={`translate(${offset})`}>
            <image href={asset(`images/${filling}-round-640.avif`)} {...IMAGE} clipPath={`url(#${clip})`} />
          </g>
        ))}
      </svg>
    </div>
  )
}
