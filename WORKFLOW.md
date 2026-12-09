# How the HPCL Marine Logistics dashboard works

A single-page Next.js 16 (App Router) site built for an HPCL hackathon. It explains how crude
oil moves from foreign suppliers to Indian ports and refineries, and shows a mock decision
dashboard: port capacity vs. usage, landed cost per route, and which refinery each port should
feed. All numbers come from a typed data file; there is no backend or database.

## Request / data flow

```mermaid
flowchart LR
    D[src/data/logistics.ts<br/>ports, routes, refineries] --> P[src/app/page.tsx<br/>server component]
    IMG[public/images/day*.png] -->|fs.readdirSync at build time| P
    P -->|next build: static HTML| V[Vercel CDN]
    V --> B[Browser]
    B -->|NEXT_PUBLIC_GOOGLE_MAPS_API_KEY| G[Google Maps JS API]
    B -->|theme choice| LS[(localStorage: theme)]
```

The `/` route is prerendered at build time. Interactive parts are client components:
the image carousel, the Google map with port markers, and the theme toggle.

## Main components

| File | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Fonts, metadata, pre-paint theme script, `ThemeProvider`, background glow |
| `src/app/page.tsx` | Whole page: top bar, header, hero, challenge cards, analytics, port list, route tables, refinery links |
| `src/data/logistics.ts` | Types and data: `ports`, `routeComparisons`, `refineryLinks`, `oilFlowStages`, `dashboardAnswers`, ... |
| `src/components/PortRouteAnalytics.tsx` | Port count / total capacity tiles and an auto-advancing image carousel |
| `src/components/PortMap.tsx` | Google Map with a marker per port, coloured by utilisation (green < 40%, yellow, orange, red >= 85%) and an info window |
| `src/context/ThemeContext.tsx` | Light/dark state; reads the class on `<html>` and writes `localStorage.theme` |
| `src/components/ThemeToggle.tsx` | Sun/moon button in the header |
| `src/components/DayNightShowcase.tsx`, `StaticBackground.tsx` | Earlier experiments, not rendered on the page |
| `src/app/globals.css` | Tailwind v4 import and the theme layer (see below) |

## Theming

The page uses Tailwind palette classes directly (`bg-white`, `text-slate-600`, `blue-*`).
`globals.css` remaps the palette variables those classes read: in light mode blues become greens
(white + green theme), in dark mode surfaces become black (#000 / #0a0a0a / #111) with emerald
accents. An inline script in `layout.tsx` sets the `light` or `dark` class before first paint
(saved choice, otherwise the OS preference), so there is no flash.

## Data model (`src/data/logistics.ts`)

- `Port`: id, name, city, lat/lng, capacityMtpa, utilizationMtpa, landedCostUsdPerBbl, pipelines, notes
- `RouteComparison`: a crude grade with freight, duties and average price per Indian port
- `RefineryLink`: refinery, location, demandMtpa, preferredPorts, rationale

## External services

- Google Maps JavaScript API (via `@react-google-maps/api`) for the port map.
- Google Fonts (Geist) through `next/font`, downloaded at build time.

## Local setup

```bash
npm ci
echo "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=..." > .env.local   # optional, map shows a notice without it
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Tests

No automated tests. `npm run lint` (ESLint with `eslint-config-next`) and `npm run build` are the
checks; both pass.

## Deployment

Vercel, connected to this GitHub repository: pushes to `main` deploy to
https://hpcl-hackaathon.vercel.app.

## Environment variables

- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps browser key (public by design, restrict it to the site's domain).
