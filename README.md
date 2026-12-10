# HPCL Marine Logistics Dashboard

**Live site:** https://hpcl-hackaathon.vercel.app

A hackathon concept site for HPCL crude-oil logistics. It opens on full-screen footage of crude
tankers, walks through the oil-flow journey, explains why under-utilised ports cost money, and
presents a dashboard-style view of port capacity vs. usage, landed cost per route, an interactive
port-network map and port-to-refinery recommendations. Built with Next.js 16, React 19,
Tailwind CSS v4, Framer Motion and Leaflet.

## Screenshots

| Light | Dark |
| --- | --- |
| ![Hero, light theme](docs/screenshots/home-light.png) | ![Hero, dark theme](docs/screenshots/home-dark.png) |
| ![Port network map, light theme](docs/screenshots/ports-light.png) | ![Port network map, dark theme](docs/screenshots/ports-dark.png) |
| ![Route economics, light theme](docs/screenshots/routes-light.png) | ![Oil-flow journey, dark theme](docs/screenshots/journey-dark.png) |

<img src="docs/screenshots/home-mobile.png" alt="Hero on a phone" width="260">

## Features

- Full-screen hero with looping tanker video, KPI tiles and a second container-port video band
- Oil-flow timeline: producer → ship → Indian port → refinery
- Port cards with capacity, usage, landed cost and an Overloaded / Busy / Underused badge
- Interactive map (no API key needed) with terminals sized by capacity, coloured by utilisation,
  and dashed links to the refineries they feed
- Route economics per crude grade with total landed cost and the cheapest port marked
- Day/night photo gallery that follows the theme
- Dark/light theme toggle (follows the OS by default, remembers your choice), responsive down to 360px,
  animations and video paused for visitors who prefer reduced motion

## Getting started

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

No environment variables are needed.

## Credits

- Background footage: U.S. Coast Guard (tankers off Southern California) and USDA (Wando Welch
  container terminal), both public domain, via Wikimedia Commons.
- Map tiles: Esri Canvas basemaps, © OpenStreetMap contributors.
- Figures are illustrative hackathon data, not official HPCL numbers.

## How it works

See [WORKFLOW.md](WORKFLOW.md) for the architecture, data model and deployment.
