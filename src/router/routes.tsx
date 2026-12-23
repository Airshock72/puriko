import type { RouteObject } from 'react-router-dom'
import { PublicLayout } from 'src/layouts/PublicLayout'
import { HomePage } from 'src/modules/home/HomePage'
import { MenuPage } from 'src/modules/menu/MenuPage'
import { NotFoundPage } from 'src/modules/notFound/NotFoundPage'

// One route per page, with an optional language, so changing the language keeps the page and its state
export const routes: Array<RouteObject> = [{
  element: <PublicLayout />,
  children: [
    { path: '/en?', element: <HomePage /> },
    { path: '/en?/menu', element: <MenuPage /> },
    { path: '*', element: <NotFoundPage /> }
  ]
}]
