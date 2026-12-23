# Puriko

A website for Puriko (პურიკო), a bakery in Didube, Tbilisi, that sells khachapuri, lobiani and other filled Georgian breads by size.

**Live site:** https://airshock72.github.io/puriko/

> This is a demo version and is not the official website of the business.

Developed by [**Gela Lomidze**](https://www.linkedin.com/in/gela-lomidze-b11b44206/).

![The Puriko home page](docs/screenshot.jpg)

## Features

- **Size picker:** choose a filling and a size, and a photo of the real pie is cut into 4, 6 or 8 slices, or shown to scale at 25 or 33 cm
- **Pies in motion:** a small khachapuri rolls across the screen as you scroll, pies beside the content turn and split into slices, and the back-to-top button is a pie slice
- **Evening storefront:** neon opening hours, an open sign that follows the real hours, and the logo as a neon sign
- **Full menu** with ingredients, regular prices and discounts
- **WhatsApp order form** for pickup or delivery, with photos in the item list and only the days and times when the bakery is open
- **Georgian and English**, each with its own address, and a language switch that keeps your place on the page
- **Light and dark themes**, with the choice remembered
- **Opening hours** with a live "open now" status in Tbilisi time
- **SEO:** canonical and language links, sitemap, sharing tags, and structured data for the bakery, its hours and the full menu with prices
- Every page is built as complete HTML, so it can be read without JavaScript
- Reduced motion, keyboard and screen reader support

## Tech stack

React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP with ScrollTrigger, i18next, React Router 7 and ESLint.

## Setup

You need [Node.js](https://nodejs.org/) 24 or newer.

```bash
git clone https://github.com/Airshock72/puriko.git
cd puriko
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173/puriko/.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site and updates it as you edit |
| `npm run build` | Builds the site into `dist/`, with one HTML file per page and language |
| `npm run preview` | Serves the built site |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style and accessibility rules |
| `npm run deploy` | Checks, builds and publishes the site |

## Folders

```text
public/            images, icons, robots.txt and the sharing picture
src/
  core/            shared components, helpers, translations, motion and SEO
  data/            business facts, menu, prices, reviews and site settings
  layouts/         the frame around every page
  modules/         header, footer, home, menu, order and 404
  router/          the routes
  styles/          theme colours, components and page transitions
tools/             writes the final HTML files and publishes the site
```

## Editing content

| To change | Edit |
|---|---|
| Phone, links, map position, opening hours | `src/data/business.ts` |
| Items, prices and discounts | `src/data/menu.ts` |
| Reviews | `src/data/reviews.ts` |
| Text and item names | `src/core/i18n/ka.ts` and `src/core/i18n/en.ts` |
| Colours and type sizes | `src/styles/theme.css` |
| Site address, demo or live | `src/data/site.ts` |

Both languages must have the same keys: `npm run typecheck` fails if one is missing.

If the site address changes, also update `public/robots.txt`.

### Demo and live

`status` in `src/data/site.ts` controls three things:

| | `demo` | `live` |
|---|---|---|
| Search engines | Asked not to index | Allowed to index |
| Footer | Shows the demo notice | No notice |
| Order form | Shows a preview of the message | Opens WhatsApp |

## Deployment

```bash
npm run deploy
```

This runs lint, type-check and build, then publishes `dist/` as a new commit on the `gh-pages` branch. Pushing to `main` alone does not update the site.

In the repository settings, **Pages > Source** must be **Deploy from a branch**, with `gh-pages` and `/ (root)`.

## Credits

The [FiraGO](https://github.com/bBoxType/FiraGO) font is used under the SIL Open Font License, included in `src/assets/fonts/OFL.txt`. Photos and the logo belong to Puriko.
