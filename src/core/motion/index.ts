import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const EASE = { knife: 'power3.inOut', part: 'back.out(1.6)', settle: 'power3.out' } as const
export const DURATION = { knife: 0.4, part: 0.6, settle: 0.8 } as const

export { gsap, ScrollTrigger, useGSAP }

/** Measures every scroll animation again once the page height has settled: styles, fonts, language or a longer order. */
export const watchPageHeight = () => {
  let height = 0
  const refresh = gsap.delayedCall(0.6, () => { ScrollTrigger.refresh() }).pause()
  const observer = new ResizeObserver(([entry]) => {
    if (Math.abs(entry.contentRect.height - height) < 1) return
    height = entry.contentRect.height
    refresh.restart(true)
  })
  observer.observe(document.body)
  return () => {
    observer.disconnect()
    refresh.kill()
  }
}
