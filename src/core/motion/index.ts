import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const EASE = { knife: 'power3.inOut', part: 'back.out(1.6)', settle: 'power3.out' } as const
export const DURATION = { knife: 0.4, part: 0.6, settle: 0.8 } as const

export { gsap, ScrollTrigger, useGSAP }
