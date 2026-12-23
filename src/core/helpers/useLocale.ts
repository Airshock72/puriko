import { useLocation } from 'react-router-dom'
import { getLocale, getPage } from './locale'

export const useLocale = () => {
  const { pathname } = useLocation()
  return { locale: getLocale(pathname), page: getPage(pathname) }
}
