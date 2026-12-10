# SIPS MUN Website

The conference site for SIPS MUN 2026. It brings programme information, committees, registration links, FAQs and the brochure into one place.

[Open the conference website](https://sipsmun.vercel.app/)

## What it does

- Presents conference information, committees and secretariat pages, a timeline and FAQs.
- Shows a registration countdown and switches to external registration links when the configured time is reached.
- Displays the conference brochure in an embedded PDF viewer.
- Supports direct navigation to subpages through the Vercel single-page app rewrite.

## Architecture

| Path | Responsibility |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | React Router routes and shared navigation layout |
| [`src/data.js`](src/data.js) and [`src/data/faqs.js`](src/data/faqs.js) | Conference content, registration settings and FAQ entries |
| [`src/pages/`](src/pages/) and [`src/sections/`](src/sections/) | Route views and homepage sections |
| [`public/`](public/) | Public assets, brochure and crawler metadata |
| [`vercel.json`](vercel.json) | Hosting rewrites for client routes |

The frontend uses React, Vite, CSS Modules, Framer Motion and React-PDF.

## Run locally

Use Node.js 18 or later and npm.

```bash
npm ci
npm run dev
```

Open the Vite address. Use `npm run build` to generate `dist/` and `npm run preview` to inspect that build locally.

## Status and maintenance

This is the published site for a specific conference edition. Registration uses external forms, and the embedded brochure relies on a remote PDF.js worker. Review event dates, registration destinations, public assets and crawler metadata before adapting it to a new edition. The [project notes](documentation/summary.md) provide development context.

## Authors and license

Jagrat Ahuja (lead developer) and Tathagat Singh (co-developer). MIT License, as declared in the project documentation.
