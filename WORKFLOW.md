# How the HPCL Marine Logistics dashboard works

A single-page Next.js 16 (App Router) site built for an HPCL hackathon. It explains how crude
oil moves from foreign suppliers to Indian ports and refineries, and shows a mock decision
dashboard: port capacity vs. usage, landed cost per route, and which refinery each port should
feed. All numbers come from a typed data file; there is no backend or database.

## Request / data flow

```mermaid
flowchart LR
    D[src/data/logistics.ts<br/>ports, routes, refineries] --> P[src/app/page.tsx<br/>server component]
    VID[public/videos/*.mp4] --> B
    P -->|next build: static HTML| V[Vercel CDN]
    V --> B[Browser]
    B -->|map tiles| T[Esri basemap tiles]
    B -->|theme choice| LS[(localStorage: theme)]
```

The `/` route is prerendered at build time. Interactive parts are client components: the
navbar, the background videos, scroll-reveal animations, the Leaflet map and the theme toggle.

## Page sections

1. **Hero**: tanker video, headline, calls to action and four KPI tiles computed from the data
   (terminals, total capacity, spare capacity, lowest landed cost).
2. **Journey** (`#journey`): the four oil-flow stages.
3. **Challenge** (`#challenge`): what idle capacity means, the four post-arrival questions and
   how the dashboard answers each.
4. **Ports** (`#ports`): container-port video band, the map (sticky on desktop) and one card per port.
5. **Day / night gallery**: day photos in light mode, night photos in dark mode.
6. **Routes** (`#routes`): freight + duties + crude price = landed cost; the lowest is marked "Best".
7. **Refineries** (`#refineries`): demand and preferred ports for each HPCL refinery.

## Main files

| File | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Fonts, metadata, pre-paint theme script, `ThemeProvider` |
| `src/app/page.tsx` | All page sections |
| `src/data/logistics.ts` | Types and data: `ports`, `routeComparisons`, `refineryLinks`, `oilFlowStages`, `dashboardAnswers`, ... |
| `src/lib/utilization.ts` | Port status: Overloaded ≥ 85%, Busy ≥ 60%, otherwise Underused |
| `src/components/Navbar.tsx` | Fixed navbar: transparent over the hero, solid after scrolling, mobile menu |
| `src/components/VideoBackground.tsx` | Muted looping video; plays only while visible, stays on the poster for reduced motion |
| `src/components/Reveal.tsx` | Fade-up on first scroll into view (Framer Motion) |
| `src/components/PortMap.tsx`, `PortMapInner.tsx` | Leaflet map loaded in the browser only; theme-matched tiles, port circles, refinery links |
| `src/context/ThemeContext.tsx`, `src/components/ThemeToggle.tsx` | Light/dark state and the sun/moon button |
| `src/app/globals.css` | Tailwind v4 import, theme tokens, glass panels, 3D card hover, animations |

## Theming

`globals.css` defines CSS variables (`--bg`, `--fg`, `--muted`, `--line`, `--brand`, ...) and
exposes them to Tailwind as `bg-bg`, `text-fg`, `border-line`, `text-brand` and so on. Light mode
is white and green; dark mode is pure black with white text and emerald, cyan and violet accents.
An inline script in `layout.tsx` sets the `light` or `dark` class before first paint (saved
choice, otherwise the OS preference), so there is no flash.

## Data model (`src/data/logistics.ts`)

- `Port`: id, name, city, lat/lng, capacityMtpa, utilizationMtpa, landedCostUsdPerBbl, pipelines, notes
- `RouteComparison`: a crude grade with freight, duties and average price per Indian port
- `RefineryLink`: refinery, location, lat/lng, demandMtpa, preferredPorts, rationale

## External services

- Esri Canvas basemap tiles for the map (no key).
- Google Fonts (Geist) through `next/font`, downloaded at build time.

## Local setup

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Tests

No automated tests. `npm run lint`, `tsc --noEmit` and `npm run build` are the checks; all pass.
The layout was checked for horizontal overflow at 360, 390, 768, 1024 and 1440 px in both themes.

## Deployment

Vercel, connected to this GitHub repository: pushes to `main` deploy to
https://hpcl-hackaathon.vercel.app. No environment variables are required.
