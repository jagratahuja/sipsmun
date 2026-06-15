# SIPS MUN 2026 App Summary

## Overview
This repository contains the frontend web application for **SIPS MUN 2026** (Shah International Public School Model United Nations), a premium, modern conference website designed to showcase event details, committees, and secretariat members.

## Tech Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM (`react-router-dom`)
- **Styling**: Vanilla CSS Modules (`.module.css`), adopting a modern, dark premium aesthetic (Charcoal, Ivory, Crimson, Gold palette).
- **Animations**: Framer Motion for scroll-triggered micro-interactions and page transitions.
- **Analytics/Performance**: `@vercel/analytics`, `@vercel/speed-insights`.

## Architecture & File Structure
The project follows a standard React/Vite layout:

### `src/` Directory
- **`App.jsx`**: The root component. Handles routing using `BrowserRouter`, provides a global `ScrollProgress` indicator, and applies `AnimatePresence` for smooth page transition animations.
- **`main.jsx`**: Application entry point.
- **`index.css`**: Global variables, reset, and base typography definitions.
- **`data.js`**: Centralized content/data file containing arrays of committees and secretariat members (helps avoid hardcoding in components).

### Pages (`src/pages/`)
Each page corresponds to a route:
1. **`HomePage.jsx`** (`/`): Composed of various sections (Hero, Snapshot, Overview, CommitteesSection, Timeline, SecretariatSection, Resources, FinalCTA).
2. **`AboutPage.jsx`** (`/about`): Detailed background about the conference, school, and mission.
3. **`CommitteesPage.jsx`** (`/committees`): Detailed views for each of the five committees.
4. **`SecretariatPage.jsx`** (`/secretariat`): Roster of the organizing team, broken down into Core, Department Heads, and Under Secretary Generals, complete with specific UI treatments for leadership.
5. **`ContactPage.jsx`** (`/contact`): Form and contact details.
6. **`PrivacyPolicyPage.jsx`** (`/privacy-policy`): Legal and privacy compliance information.

### Sections (`src/sections/`)
Modular pieces used mostly on the `HomePage`, but built to be reusable:
- `Hero`, `Overview`, `CommitteesSection`, `SecretariatSection`, `Timeline`, `Snapshot`, `Resources`, `FinalCTA`.

### Components (`src/components/`)
Reusable UI elements:
- `Navbar.jsx`: Responsive navigation header.
- `Footer.jsx`: Site footer with links and branding.
- `ScrollToTop.jsx`: Utility component to reset scroll position on route changes.

## Styling Patterns & Aesthetic
- **CSS Modules**: Every component/page/section (except App/main) uses local scoped CSS (e.g., `Hero.module.css`).
- **Color Palette**: 
  - Backgrounds: Dark charcoals (`--charcoal`, `--charcoal-2`, etc.)
  - Text: Ivory variants (`--ivory`, `--text-secondary`, `--text-muted`)
  - Accents: Crimson (`--crimson`) and Gold (`--gold`).
- **Animations**: heavily leverages `framer-motion`'s `motion.div`, `whileInView` for scroll triggers, and layout animations.
- **Alignment**: Text alignment is typically centered in introductory sections. 
- **Cards**: Elements like Committee Cards or Secretariat Avatars use subtle linear gradients, border styling, and hover elevations. Core Secretariat members (e.g., Director General) have custom gold gradients and pulsing animations.

## Intended Use for AI Assistants
When modifying or extending this application:
1. **Data Updates**: Make changes in `src/data.js` before altering component markup.
2. **Styling**: Stick to the CSS custom properties in `src/index.css`. Use CSS modules, and avoid generic global classes unless strictly necessary.
3. **Animations**: Maintain the use of `framer-motion` for consistency. Follow the existing `initial`, `whileInView`, and `viewport` prop patterns for scroll reveals.
4. **Layouts**: Use Flexbox and CSS Grid. Mobile responsiveness is achieved via standard media queries in the respective module CSS files.
