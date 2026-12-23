import { useLayoutEffect, useRef } from 'react'

/**
 * Moves one highlight between the options of a radio group. The position is measured and passed to CSS as variables:
 * see `[data-thumb]` in switches.css. Until it runs, the checked option shows its own highlight.
 */
export const useSlidingThumb = <T extends HTMLElement>(value: string) => {
  const group = useRef<T>(null)

  useLayoutEffect(() => {
    const box = group.current
    if (!box) return
    const place = () => {
      const option = box.querySelector(':checked')?.closest('label')
      if (option) {
        box.style.setProperty('--thumb-x', `${option.offsetLeft}px`)
        box.style.setProperty('--thumb-y', `${option.offsetTop}px`)
        box.style.setProperty('--thumb-w', `${option.offsetWidth}px`)
        box.style.setProperty('--thumb-h', `${option.offsetHeight}px`)
      }
      box.dataset.thumb = option ? 'on' : 'off'
    }
    place()
    let isFirst = true
    const observer = new ResizeObserver(() => {
      if (!isFirst) place()
      isFirst = false
    })
    // The options too: the checked one is bolder, so it gets wider
    for (const label of box.querySelectorAll('label')) observer.observe(label)
    observer.observe(box)
    return () => observer.disconnect()
  }, [value])

  return group
}
