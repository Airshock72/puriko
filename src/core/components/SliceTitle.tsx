import { useRef } from 'react'
import { DURATION, EASE, gsap, MOTION_OK, useGSAP } from 'src/core/motion'

/** A section heading that arrives cut along a diagonal, then its halves slide together. Without motion it is plain text. */
export const SliceTitle = ({ text, className = '' }: { text: string; className?: string }) => {
  const title = useRef<HTMLHeadingElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const element = title.current
      if (!element || element.getBoundingClientRect().top < window.innerHeight * 0.5) return
      element.classList.add('is-sliced')
      gsap.fromTo(element, { '--apart': 1 }, {
        '--apart': 0, duration: DURATION.settle, ease: EASE.settle,
        scrollTrigger: { trigger: element, start: 'top 82%', once: true },
        onComplete: () => element.classList.remove('is-sliced')
      })
      return () => element.classList.remove('is-sliced')
    })
  }, { dependencies: [text], revertOnUpdate: true })

  return (
    <h2 ref={title} data-text={text} className={`slice-title text-title font-extrabold text-balance ${className}`}>
      <span>{text}</span>
    </h2>
  )
}
