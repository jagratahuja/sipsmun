# Walkthrough: Brochure & FAQ Release (v1.4)

## Changes Made

### 1. Official Brochure System
- **PDF Renamed**: Moved `SIPSMUN-2026-Brochure.pdf` to `brochure.pdf` for cleaner URLs.
- **BrochurePage Integration**:
  - Implemented `react-pdf` to provide an inline, responsive viewing experience without forcing a download immediately.
  - Extracted **Quick Facts** (Venue, Dates, Deadline, Fees) to highlight them directly on the page.
  - Implemented the **Web Share API** (falling back to clipboard copy) to make sharing the brochure page easy.
  - Added a direct **Download PDF** button.
- **Homepage Section**: Created `BrochureSection.jsx` and integrated it into `HomePage.jsx` to direct users to the new brochure experience.

### 2. FAQ System
- **Data Source**: Created `src/data/faqs.js` containing 14 FAQs grouped into three specific categories: *Conference Basics*, *Participation & Registration*, and *Committees & Policies*.
- **FAQ Page**: Built `FAQPage.jsx` with a search bar and category filters.
- **Accordion UI**: Built a reusable, accessible `Accordion.jsx` component using `framer-motion` for smooth expand/collapse animations.
- **Homepage Section**: Created `FAQSection.jsx` that displays the top 6 FAQs with a link to the full FAQ page. Added this section to `HomePage.jsx`.
- **Navigation**:
  - Updated `Navbar.jsx` to include **Brochure** and **FAQ** (removed Secretariat from Navbar to save space, but kept it in Footer).
  - Updated `Footer.jsx` to ensure all links are present.
- **Routing**: Added `/faq` route and a redirect from `/faqs` -> `/faq` in `App.jsx`.

## Testing Performed
- **Build Verification**: Ran `npm run build` successfully. The production bundle compiled without errors after adjusting the `react-pdf` CSS import path.
- **Dependency Management**: Installed `react-pdf` cleanly.

## Validation Results
- The application compiles perfectly.
- All new routes and sections are integrated.
- The UI follows the existing SIPSMUN 2026 design system, maintaining typography, spacing, and animations.
