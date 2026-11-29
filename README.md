# Le Piano · Café Restaurant

Website for Le Piano café-restaurant (Remara), built with **Next.js** (App Router, TypeScript) and **Three.js**.

- Home page with an interactive 3D piano keyboard (keys play a soft note when tapped)
- The menu: 9 categories, each with its own page at `/menu/<category>`
- Opening hours, address and Instagram contact

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
app/
  layout.tsx          fonts (Cormorant Garamond + Jost) and metadata
  page.tsx            home page
  menu/[id]/page.tsx  one page per menu category (statically generated)
  globals.css         all styles
components/
  PianoHero.tsx       the Three.js piano scene
  Nav.tsx, Footer.tsx, Reveal.tsx, Icon.tsx
lib/menu.ts           the menu data
public/               logo
```

## Editing the menu

Everything is in `lib/menu.ts`. Each item is `[name, description, price in DH, optional tag]`.
The dishes, prices and hours are placeholders until the café's real menu is added.

## Deploying

The easiest option is [Vercel](https://vercel.com/new): import this repository and deploy, no settings needed.
