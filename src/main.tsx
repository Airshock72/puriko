import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { getPage } from 'src/core/helpers/locale'
import { routes } from 'src/router/routes'
import './index.css'

const basename = import.meta.env.BASE_URL
const router = createBrowserRouter(routes, { basename })
const app = <StrictMode><RouterProvider router={router} /></StrictMode>
const root = document.getElementById('root')
if (!root) throw new Error('#root is missing')

// 404.html is built in Georgian but serves every unknown address, so there the page renders from scratch
const isBuilt = root.childElementCount > 0 && getPage(location.pathname.slice(basename.length - 1)) !== null
if (isBuilt) hydrateRoot(root, app)
else createRoot(root).render(app)
