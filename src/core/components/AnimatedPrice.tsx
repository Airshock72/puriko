import { useLayoutEffect, useRef } from 'react'
import { formatPrice } from 'src/core/helpers/format'
import { useLocale } from 'src/core/helpers/useLocale'
import { DURATION, EASE, gsap, MOTION_OK } from 'src/core/motion'

/** A price that counts from the old amount to the new one. Screen readers get only the final amount. */
export const AnimatedPrice = ({ value }: { value: number }) => {
  const { locale } = useLocale()
  const text = useRef<HTMLSpanElement>(null)
  const shown = useRef(value)

  useLayoutEffect(() => {
    const element = text.current
    if (!element || shown.current === value) return
    if (!window.matchMedia(MOTION_OK).matches) {
      shown.current = value
      return
    }
    const amount = { value: shown.current }
    const show = () => {
      shown.current = amount.value
      element.textContent = formatPrice(amount.value, locale)
    }
    show()
    const tween = gsap.to(amount, { value, duration: DURATION.part, ease: EASE.settle, onUpdate: show })
    return () => {
      tween.kill()
      element.textContent = formatPrice(value, locale)
    }
  }, [value, locale])

  return (
    <>
      <span className='sr-only'>{formatPrice(value, locale)}</span>
      <span ref={text} aria-hidden>{formatPrice(value, locale)}</span>
    </>
  )
}
