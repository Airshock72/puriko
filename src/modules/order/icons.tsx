import type { ReactNode } from 'react'

const icon = (shape: ReactNode) => <svg viewBox='0 0 24 24' aria-hidden className='field-icon'>{shape}</svg>

export const ICONS = {
  add: icon(<path d='M12 5v14M5 12h14' />),
  time: icon(<><circle cx='12' cy='12' r='8.5' /><path d='M12 7.5V12l3 2' /></>),
  name: icon(<><circle cx='12' cy='8' r='3.8' /><path d='M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6' /></>),
  phone: icon(<path d='M6 3.5h3l1.7 4.5-2.2 1.7a12 12 0 0 0 5.8 5.8l1.7-2.2 4.5 1.7v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.7a2 2 0 0 1 2-2.2z' />),
  address: icon(<><path d='M12 21c4.5-4.6 7-8 7-11a7 7 0 1 0-14 0c0 3 2.5 6.4 7 11z' /><circle cx='12' cy='10' r='2.5' /></>),
  pickup: icon(<path d='M5 8.5h14l-1 12H6zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5' />),
  delivery: icon(<><circle cx='6' cy='17' r='2.8' /><circle cx='18' cy='17' r='2.8' /><path d='M8.8 17h6.4L17 9h-3M3 11h6l1.5 6M17 9l1 5' /></>)
} as const
