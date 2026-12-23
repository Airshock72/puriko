import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { getPath } from 'src/core/helpers/locale'
import type { Page } from 'src/core/helpers/locale'
import { useLocale } from 'src/core/helpers/useLocale'

interface LocaleLinkProps extends Omit<ComponentProps<typeof Link>, 'to'> { page?: Page; hash?: string }

export const LocaleLink = ({ page = 'home', hash, ...props }: LocaleLinkProps) => {
  const { locale, page: current } = useLocale()
  return <Link {...props} to={{ pathname: getPath(page, locale), hash }} viewTransition={current !== page} />
}
