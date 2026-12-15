# ZYXX Kitchen & Bar

The working project is in `D:\ZYXX`. The website is an independent Next.js Pages Router implementation with TypeScript, React, custom CSS, GSAP and local Figtree and Oswald fonts. The output is a static export. No credentials or environment file are required.

## Run locally

Node 22.16 and npm 11.6 were used for verification. Open PowerShell in the project directory. Run `npm ci` first to install the dependencies from the lockfile.

- `npm run dev` starts the development server. Use the local URL it prints.
- `npm run build` produces the static site under `out`.
- `npm run preview` serves that folder on http://127.0.0.1:3250 by default. To choose another port, set `$env:PORT=3267` before running it.
- `npm run lint` and `npm run typecheck` check the source.
- `npm test` starts an isolated server on a free local port, checks all exported HTML and opens Chrome to test interactions at three widths. Run the production build first. Install Google Chrome or set CHROME_CHANNEL to an installed Playwright channel.

## Deploy

Serve the contents of `out` at the root of a static host with directory indexes and `404.html` for unknown paths. The production ZIP contains this directory's contents, including the Next.js runtime and local media. The site uses absolute paths, so opening an HTML file directly from the filesystem will not work. No website was published. Do not deploy the project root, tests, or reference screenshot archive.

## Edit content

- `data/restaurant.ts` holds the contact details, restaurant links and photo mappings. The About and journal text is in `components/Info.tsx`. The homepage and shared copy live in `pages/index.tsx`, `components/Shared.tsx`, `components/Shell.tsx` and `components/Food.tsx`. Review the hours in the badge, contact and FAQ if they change.
- `data/menu.ts` holds 136 food entries across 15 categories. Keep each slug unique. Update the matching PDF in `public/brand` and displayed menu totals when changing the selection.
- `pages/[...route].tsx` generates the category, dish, journal and utility routes. The original menu cover supplied the vector brand artwork.
- Read [RESTAURANT_DATA.md](RESTAURANT_DATA.md), [CLIENT_ASSETS_REQUIRED.md](CLIENT_ASSETS_REQUIRED.md) and [PHOTOS.md](PHOTOS.md) before launch.

## Compare renders

Open `audit/index.html` in the original D: project to view the local screenshot archive. Select a page and width, then switch between sections, full-page captures, and interaction states. Click an image to see it at native size. The overlay slider compares aligned top edges. [VISUAL_COMPARISON.md](VISUAL_COMPARISON.md) describes the measurements and limitations. [REFERENCE_AUDIT.md](REFERENCE_AUDIT.md) records the original dimensions.

With the preview running, use `node audit/scripts/local.cjs http://127.0.0.1:3250/ audit/verified` for local captures. The optional last two arguments accept comma-separated route names and widths. Use `node audit/scripts/report.cjs` to regenerate the viewer from stored evidence. The optional geometry script requires Python 3. Run `python audit/scripts/diff.py audit/ref audit/verified`. Reference reruns require network access and the live public template. The captured reference is for visual verification only.

Git and the source ZIP omit screenshot data, generated exports, caches and node_modules. The project directory on D: retains all comparison evidence.
