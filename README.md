# dakshshah.vercel.app

My personal site. A single page with tabbed sections for background,
internships, projects, stack and education.

**Live:** https://dakshshah.vercel.app

## Stack

- **Next.js 16.5** (App Router) with **React 19.3**, TypeScript, Turbopack
- **Tailwind CSS 4.3**, with the palette and type scale declared as design
  tokens in a single `@theme` block
- **simple-icons** for brand logos, imported by name so the bundle only
  carries the ~30 marks actually used instead of all 3,000-odd
- `next/font` for Gabarito, Nunito and Sono, self-hosted at build time
- `next/image` with static imports, so every photo gets a generated blur
  placeholder and a correct intrinsic size

## Layout

```
app/
  layout.tsx     fonts, metadata, the animated background layers
  globals.css    design tokens, keyframes, component classes
  portfolio.tsx  the page itself, tab state, photo deck
  tech.tsx       logo chips and the grouped stack grid
lib/
  content.ts     all copy and data, typed and kept out of the markup
  icons.ts       the explicit simple-icons imports
```

Everything that reads as content lives in `lib/content.ts`. Editing the
site's text never means touching a component.

## Notes on a couple of choices

The background is five stacked layers (grid, contour, three colour washes
and an SVG turbulence grain) rather than an image, so it costs no network
requests and scales to any viewport. It sits behind everything at
`z-index: -1`, which means `body` has to stay transparent and the page
colour belongs on `html`.

Accent colours are passed down as a CSS custom property through inline
`style`, not as Tailwind classes. Tailwind can't generate class names at
runtime, and per-section accents are a runtime value.

Every animation is wrapped in `prefers-reduced-motion`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deployed on Vercel from `main`.
