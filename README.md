# Mohammed Fuzail — portfolio

Cinematic single-page portfolio. React 19 + TypeScript + Vite, Tailwind 4 through
`@tailwindcss/vite`, and animation components from [React Bits](https://reactbits.dev)
installed as source (LightRays, SplitText, BlurText, RotatingText, SpotlightCard,
AnimatedContent, ScrollReveal, CountUp).

Free components only, no paid services, no API keys at runtime.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # type-check + production build into dist/
npm run preview
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, builds the site and publishes it
to GitHub Pages at https://dayumcodes.github.io/portfolio-react-bits/

`base` in `vite.config.ts` is set to `/portfolio-react-bits/` to match the project page URL.

## Editing content

- Project cards: `src/data/work.ts`
- Copy for each section: `src/sections/*.tsx`
- Colours, fonts and global styles: `src/index.css` (Tailwind 4 `@theme` tokens)
