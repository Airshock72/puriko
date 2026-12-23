import { asset } from 'src/core/helpers/format'

/** The bakery's own wordmark, used as a mask so it can take the colour of each theme. */
export const Logo = () => (
  <span aria-hidden className='block h-6 w-24 min-[23rem]:h-7 min-[23rem]:w-28 bg-brand' style={{ mask: `url(${asset('images/puriko-logo.webp')}) center / contain no-repeat` }} />
)
