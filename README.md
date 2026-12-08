# FUZON

Marketing site for Fuzon Agency, migrated from a single-page HTML/CSS project to Next.js (App Router) with Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

> Note: the dev/build scripts use Next's Webpack pipeline (`--webpack`) because the machine's Application Control policy blocks the native SWC binary that Turbopack requires. On a machine without that restriction, Turbopack works too.

## Structure

```
public/images/            Original PNG assets (filenames preserved)
src/
  app/
    layout.jsx            Root layout, fonts and metadata
    page.jsx              Home page composition
    globals.css           Tailwind entry: design tokens (@theme) and the marquee keyframes
  components/
    layout/Navbar.jsx
    sections/             Hero, Brands, About, Services, Marquee, HowItWorks
  lib/
    services.js           Service content shared by Services and Marquee
postcss.config.mjs        Tailwind PostCSS plugin
```

## Styling

Styling is done with Tailwind CSS v4 utility classes. The only custom CSS lives in
`src/app/globals.css`: the `@theme` design tokens (brand palette, fonts,
breakpoints, marquee animation) and the marquee `@keyframes`. There are no
component-level stylesheets.

The original design uses a 992px breakpoint (`tab`) and a 640px mobile
breakpoint (`mob`), exposed as custom Tailwind breakpoints.

## Optional environment

`NEXT_PUBLIC_SITE_URL` – absolute site URL used for Open Graph metadata (defaults to `http://localhost:3000`).
