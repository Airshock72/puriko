/** Radius of the cutting shapes: slightly more than the pie, so the crust is never trimmed. */
const REACH = 52

/** One slice of a round pie centred on 0 0, and where it goes when it is pulled out by `gap`. */
export const getSlice = (index: number, count: number, gap: number) => {
  const step = 2 * Math.PI / count
  const start = index * step - Math.PI / 2
  const point = (angle: number, radius: number) => `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
  return {
    path: `M0 0L${point(start, REACH)}A${REACH} ${REACH} 0 0 1 ${point(start + step, REACH)}Z`,
    offset: point(start + step / 2, gap)
  }
}
