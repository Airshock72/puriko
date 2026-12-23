import type { ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'

export const ExternalLink = ({ children, ...props }: ComponentProps<'a'>) => {
  const { t } = useTranslation()
  return (
    <a {...props} target='_blank' rel='noreferrer'>
      {children}
      <span className='sr-only'> ({t($ => $.actions.newTab)})</span>
    </a>
  )
}
