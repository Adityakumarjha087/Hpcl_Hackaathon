# HPCL Marine Logistics Dashboard

**Live site:** https://hpcl-hackaathon.vercel.app

A hackathon concept site for HPCL crude-oil logistics: it walks through the oil-flow journey,
explains why under-utilised ports cost money, and presents a dashboard-style view of port
capacity vs. usage, landed cost per route, a Google Maps port network and port-to-refinery
recommendations. Built with Next.js 16, React 19, Tailwind CSS v4 and Framer Motion.

## Screenshots

| Light | Dark |
| --- | --- |
| ![Home, light theme](docs/screenshots/home-light.png) | ![Home, dark theme](docs/screenshots/home-dark.png) |
| ![Dashboard cards, light theme](docs/screenshots/dashboard-light.png) | ![Dashboard cards, dark theme](docs/screenshots/dashboard-dark.png) |

<img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="260">

## Features

- Port list with capacity, usage, landed cost and an Overloaded / Warm / Underused badge
- Route economics tables per crude grade, refinery allocation cards
- Google Maps port network with utilisation-coloured markers (needs an API key)
- Dark/light theme toggle (follows the OS by default, remembers your choice), responsive down to 360px

## Getting started

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

Optional: put `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=<key>` in `.env.local` to render the map.

## How it works

See [WORKFLOW.md](WORKFLOW.md) for the architecture, data model and deployment.
