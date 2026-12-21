# ZYXX Kitchen & Bar

This project uses Next.js Pages Router, React, TypeScript and custom CSS. The homepage includes the venue story, ambience, experiences, gallery, food and drinks, location and reservations by phone. Dish and category routes use the existing menu data.

## Build

Use Node 22 and npm. Run `npm ci`, then `npm run build`. The static export is in `out`. Serve the contents at the domain root with directory indexes enabled. Use `404.html` for missing routes. No runtime secrets are needed.

## Check

- `npm run typecheck` checks TypeScript after route generation.
- `npm test` checks the exported pages and exercises navigation and gallery controls in Chrome.
- `node tests/smoke.cjs --offline` runs the browser checks with requests fulfilled directly from the export.
- `npm run preview` serves the export on 127.0.0.1 port 3250.
- `npm run dev` starts the Next.js development server.

## Content

Edit the homepage in pages/index.tsx and structured restaurant data in data/restaurant.ts. The food and beverage PDFs are in public/brand. Update data/menu.ts alongside changes to the food PDF. See PHOTOS.md for approved image sources. data/links.json maps legacy paths to homepage sections. Earlier layout audits describe the previous design.
