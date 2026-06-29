# SIPS MUN 2026 - Brochure & FAQ Release Implementation Plan

## Phase 1 — Discovery & Audit Findings

### Architecture
- **Framework**: React via Vite (`App.jsx` handles routing using `react-router-dom`).
- **Styling**: Vanilla CSS with CSS modules (e.g., `Hero.module.css`). Global styles are in `index.css`.
- **Component Organization**: Broken into `src/pages/`, `src/sections/`, `src/components/`, and data is centralized in `src/data.js`.
- **Existing Content Architecture**: `data.js` acts as the single source of truth for most text on the site.

### Design System
- **Colors**: Defined in `index.css` (`--crimson`, `--gold`, `--charcoal`, `--ivory`, `--burgundy`).
- **Typography**: Instrument Serif for headings (`--font-heading`), Inter for body (`--font-body`).
- **Button Variants**: `.btn-primary` and `.btn-secondary` are defined globally in `index.css`.
- **Layout/Spacing**: Mobile-first, responsive, with global spacing variables like `--space-md`, `--space-lg`.
- **Animations**: Heavy use of `framer-motion` for page transitions (`AnimatedRoutes`) and scroll animations.

### Technical Systems
- **SEO/Analytics**: Vercel Analytics and Speed Insights are integrated in `App.jsx`.
- **Routing**: Client-side routing with `react-router-dom` and `framer-motion` `AnimatePresence`.

### Existing Pages
- Existing routes: Home (`/`), About (`/about`), Committees (`/committees`), Secretariat (`/secretariat`), Contact (`/contact`), Register (`/register`), Brochure (`/brochure`).
- The current `BrochurePage.jsx` has a "Coming Soon" placeholder and doesn't function as a full resource hub yet.
- Important information (committees, venue, dates) is currently hardcoded in `data.js` and mostly matches the brochure PDF.

## Phase 2 — Planning (Proposed Changes)

### 1. Official Brochure System
- **Route**: Use existing `/brochure` route in `App.jsx`. 
- **Page Structure (`BrochurePage.jsx`)**:
  - **Hero Section**: Introduce title, description, and key CTAs.
  - **Quick Facts**: Extract from `data.js` and the PDF (Dates, Venue, Registration details, etc).
  - **PDF Viewer**: Implement a responsive viewer using an `<embed>` or `<iframe>` pointing to `/brochure/SIPSMUN-2026-Brochure.pdf`. (Adding a complex third-party library could bloat the bundle size).
  - **Share/Download**: Add Web Share API logic (`navigator.share`) with clipboard fallback, and direct download link tracking.
- **Homepage Integration**: Create a new `BrochureSection.jsx` in `src/sections/` and add it to `HomePage.jsx` right after `Hero` or `Snapshot`.

### 2. FAQ System
- **Data Architecture**: Create `src/data/faqs.js` containing categories and items imported from the provided FAQ markdown document.
- **Routes**: Add `/faq` route and a redirect from `/faqs` to `/faq` in `App.jsx`.
- **Page Structure (`FAQPage.jsx`)**:
  - **Hero Section**: Branded messaging matching existing pages.
  - **Search & Categories**: Filter UI to quickly search questions.
  - **Accordion UI**: Accessible and animated with `framer-motion`.
- **Homepage Integration**: Create `FAQSection.jsx` to show top FAQs (6 on desktop, 4 on mobile) with a "View All FAQs" CTA. Add it to `HomePage.jsx`.
- **Navigation**: Add Brochure and FAQ to `Navbar.jsx` (desktop and mobile menus) and ensure they are appropriately placed in `Footer.jsx`.

### 3. Brochure Content Integration
- Update `src/data.js` to ensure that committee agendas, fees, and perks accurately reflect the latest brochure.

### 4. Implementation Strategy
1. **Data**: Scaffold `src/data/faqs.js`. Update `src/data.js` with any missing brochure details.
2. **Components**: Build `Accordion` component for FAQs.
3. **Pages**: Refactor `BrochurePage.jsx` and build `FAQPage.jsx`.
4. **Sections**: Build `BrochureSection.jsx` and `FAQSection.jsx`, add to `HomePage.jsx`.
5. **Routing & Nav**: Update `App.jsx`, `Navbar.jsx`, `Footer.jsx`.
6. **Testing**: Test responsive layouts, PDF rendering, downloads, shares, and search.

## Phase 3 — Questions For Review

> [!WARNING]
> Please review and provide feedback on the following questions before I begin implementation:

1. **PDF Viewer Implementation**: Do you prefer a simple responsive `<embed>`/`<iframe>` for the PDF viewer, or should we use a third-party library like `react-pdf` for a custom rendering experience? (A native `iframe` avoids large bundle size increases but relies on the browser's PDF viewer).
2. **Brochure PDF Path**: The PDF is at `/public/brochure/SIPSMUN-2026-Brochure.pdf`. Should we serve it exactly from there, or rename it to something simpler like `brochure.pdf`?
3. **FAQ Categories**: The suggested categories in the prompt (Conference Basics, Participation, Registration, Committees, Conference Information, Other) are slightly broad for the 14 questions we have. I plan to group the 14 provided questions into 3-4 tight categories (e.g., General, Registration, Committees). Does this sound good?
4. **Data File Structure**: I will create a new `src/data/faqs.js` to keep `data.js` from getting too large. Is that acceptable, or do you prefer everything in `data.js`?
5. **Navbar Additions**: Adding "Brochure" and "FAQ" to the Navbar will make it have 8 links, which might crowd the desktop header. Do you want both in the main navbar, or should we consider removing less critical ones or adjusting spacing?

## Verification Plan
- Run `npm run build` to ensure no build or React errors exist.
- Manual test of all new routes (`/brochure`, `/faq`, `/faqs`).
- Verify Web Share API and download button functionality on the Brochure page.
- Test FAQ accordion animations and search filtering.
- Review responsive layouts on mobile screen sizes.
