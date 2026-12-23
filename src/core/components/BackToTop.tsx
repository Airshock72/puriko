import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

/** A pie slice pointing up, inside a neon ring that shows how much of the page has been read. */
export const BackToTop = () => {
  const { t } = useTranslation()
  const [isShown, setIsShown] = useState(false)
  const [isGoingUp, setIsGoingUp] = useState(false)
  const ring = useRef<SVGCircleElement>(null)

  useEffect(() => {
    let last = window.scrollY
    const update = () => {
      const length = document.documentElement.scrollHeight - window.innerHeight
      setIsShown(window.scrollY > window.innerHeight * 0.6)
      if (window.scrollY !== last) setIsGoingUp(window.scrollY < last || window.scrollY > length - 80)
      last = window.scrollY
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - Math.min(1, window.scrollY / Math.max(1, length)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goUp = () => {
    // The button hides at the top, so keyboard focus moves there as well
    document.getElementById('content')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  return (
    <button type='button' onClick={goUp} aria-label={t($ => $.actions.top)} title={t($ => $.actions.top)} data-shown={isShown} data-up={isGoingUp} className='back-to-top'>
      <svg viewBox='0 0 56 56' aria-hidden className='absolute inset-0 size-full -rotate-90 fill-none' strokeWidth='2.5'>
        <circle cx='28' cy='28' r='26' className='stroke-white/15' />
        <circle ref={ring} cx='28' cy='28' r='26' pathLength='1' strokeDasharray='1' strokeDashoffset='1' className='back-to-top-ring' />
      </svg>
      <svg viewBox='0 0 24 24' aria-hidden className='back-to-top-slice'>
        <path d='M12 3L4.2 18.2a17 17 0 0 0 15.6 0z' className='fill-cheese' />
        <path d='M4.2 18.2a17 17 0 0 0 15.6 0' className='fill-none stroke-[#c9782b]' strokeWidth='3' strokeLinecap='round' />
        <g className='fill-[#c9782b]'><circle cx='12' cy='10' r='1.1' /><circle cx='9.6' cy='14.5' r='1.2' /><circle cx='14.2' cy='14.2' r='0.9' /></g>
      </svg>
    </button>
  )
}
