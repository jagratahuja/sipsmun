# SIPS MUN Website

The official marketing website for SIPS MUN 2026 — a two-day Model United Nations conference hosted by Shah International School and powered by Altior Group.

---

## 🌐 Live Demo

Website: https://sipsmun.in

---

## 💡 Overview

A modern, premium conference website built to present SIPS MUN 2026 to prospective delegates, schools, and parents. The site acts as the primary digital presence for the conference, supporting brochure distribution, Instagram-led outreach, and delegate registration (when open).

---

## ✨ Features

- Full-screen hero with stage-aware CTAs (Explore / Download Brochure / Apply Now)
- Animated glassmorphic snapshot bar with live conference stats
- Committees overview and dedicated committees page with category chips and bilingual badge
- Vertically centred alternating timeline with conference milestones
- Secretariat page with role-based colour families, SG/DG emphasis, and phone placeholders
- Contact page — Instagram (featured), Email, Phone, and full school address with directions
- About page with prominent Altior Group partner banner
- Full Privacy Policy with sticky table-of-contents sidebar and section-aware active tracking
- SPA scroll-reset on route change, mobile menu auto-dismiss on resize
- Fully responsive across desktop, tablet, and mobile

---

## ⚙️ How It Works

1. Visitor lands on the Hero and follows a primary CTA (stage-dependent)
2. Snapshot stats and Timeline present conference scale and milestones
3. Committees and Secretariat pages provide detailed structure and team information
4. Resources section surfaces brochure and registration links (stage-gated)
5. Contact page provides all official contact channels and school location
6. All content is sourced from a central `src/data.js` data model — no backend required

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Styling | CSS Modules + CSS custom properties |
| Animation | Framer Motion |
| Routing | React Router v6 |
| Deployment | Vercel |
| Analytics | Vercel Analytics + Speed Insights |

---

## 📂 Project Structure

```
sipsmun/
├── src/
│   ├── components/        # Navbar, Footer, ScrollToTop
│   ├── pages/             # Full subpages (About, Committees, Secretariat, Contact, Privacy Policy, Terms, Register, Brochure)
│   ├── sections/          # Homepage sections (Hero, Snapshot, Overview, Committees, Timeline, Secretariat, Resources, FinalCTA)
│   ├── data.js            # Central data model (conference, secretariat, committees, timeline, privacy policy, terms)
│   └── index.css          # Global design tokens and base styles
├── public/
│   ├── assets/            # School logo, Altior logo, favicons
│   ├── robots.txt         # Search engine crawl directives
│   ├── sitemap.xml        # XML sitemap for all public routes
│   └── llms.txt           # AI discoverability file
├── documentation/         # Project documentation and changelog
├── package.json
├── vercel.json            # SPA rewrite rules + security headers for Vercel deployment
└── README.md
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/jagratahuja/sipsmun
cd sipsmun
npm install
npm run dev
```

Production build:
```bash
npm run build
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--crimson` | `#6E1D19` | Structural accents, labels, borders |
| `--gold` | `#C0392B` | Primary highlights, active states, CTAs |
| `--ivory` | `#FEFDFC` | Primary text |
| `--burgundy` | `#4A0F0C` | Deep background accents |
| `--charcoal` | `#121212` | Page background |
| Heading font | Bebas Neue | All display headings |
| Body font | Inter | All body copy |

> Stat number gradient: `#F4AD12 → #C0392B` (gold to crimson)

---

## 🔢 Version History

### v1.4.1-stable — 29 June 2026

**Live Countdown & Brochure Simplicity Polish**
- **Live Registration Countdown:** Upgraded the homepage Registration banner to feature a live, second-by-second countdown timer leading up to the July 20 midnight deadline. Intelligently switches format from Days/Hours/Minutes to Hours/Minutes/Seconds in the final 48 hours.
- **Brochure Focus:** Simplified the Brochure page by removing all extraneous copy and quick facts, dedicating the entire view to the PDF viewer and download/share actions.

### v1.4.0-stable — 29 June 2026

**Brochure & FAQ Release, Information Architecture Polish**
- **Brochure Page:** Upgraded the PDF viewer to an "award-winning" continuous scroll experience. Replaced the generic Quick Facts grid with a sleek, horizontal icon banner.
- **Hero & Navbar:** Prioritized "View Brochure" as the primary Hero CTA. Switched the Instagram CTA to a subtle icon link below. Added "Secretariat" back into the Navbar directly after Committees. Added closing date to the Registration Open banner.
- **Information Architecture:** Reordered the Homepage to prioritize "Delegate Resources" above the FAQ. Removed redundant CTA and Brochure sections.
- **FAQ:** Refactored the Accordion component to support "one-open-at-a-time" behavior. Clarified the dress code to allow delegates to choose between Western and Indian Formals for Day 1 and Day 2 according to their preference.
- **Committees Cards:** Migrated committee cards to CSS Grid for flawless responsiveness and alignment.
- **Contact Page:** Fixed a bug causing the long school address to clip or truncate on mobile; it now wraps elegantly.
- **Global Data:** Updated delegate count to "300+", labeled invited schools as "Schools Invited", and corrected timeline event dates.

### v1.3.1-stable — 23 June 2026

**SEO, Accessibility, Image Optimization, Security Headers & AI Discoverability**
- **SEO:** Added `robots.txt` with sitemap directive and `sitemap.xml` covering all 9 public routes with canonical `https://www.sipsmun.in` URLs. Added Open Graph and Twitter Card meta tags plus `<link rel="canonical">` to `index.html`.
- **Accessibility:** Added proper `<h1>` to the HomePage Hero section (previously missing — used `<span>` elements). Fixed Footer heading hierarchy by converting `<h4>` column titles to `<p>` elements to avoid skipping heading levels.
- **Image Optimization:** Added explicit `width` and `height` attributes to all 6 `<img>` elements across Navbar, Footer, Hero, and About page to prevent Cumulative Layout Shift (CLS).
- **AI Discoverability:** Created `llms.txt` with comprehensive conference information (dates, venue, committees, contact, all page URLs) for AI agent and LLM crawler discovery.
- **Security Headers:** Added 5 production-safe HTTP security headers via `vercel.json`: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security`.

### v1.3.0-stable — 18 June 2026

**World-Class Portfolio Experience Redesign**
- **Foundation & Typography:** Overhauled the typographic system with **Instrument Serif** and **Inter**, using fluid `clamp()` sizing. Added global premium buttons (`.btn-primary`, `.btn-secondary`) with magnetic hover states.
- **Global Architecture:** Upgraded `framer-motion` page transitions with bespoke spring-like physics. Redesigned the Footer into a massive "mega-footer". Enhanced the frosted glass Navbar with deeper blur and saturation.
- **Hero & Homepage:** Introduced a "Diplomatic Hero" with an immense primary title and refined background orb animations. Redesigned the "By the Numbers" snapshot with deep glassmorphism and an ivory-to-transparent text gradient.
- **Content Pages:** Upgraded the Secretariat avatars to high-end editorial headshots with a sophisticated, multi-layered dark border and drop shadow.
- **Funnels:** Replaced local button components in the Registration and Brochure funnels with the new global premium magnetic buttons.
- **Polish:** Ensured deep contrast constraints and spring physics consistency across all newly implemented components.

### v1.2.1-stable — 18 June 2026

**Chore: SPA routing fix for direct subpage navigation.**
- **Vercel Rewrite Config:** Added `vercel.json` with a catch-all rewrite rule so that directly opening subpages (e.g. `/register`, `/about`, `/terms`) no longer returns a 404. All routes now correctly serve `index.html` and let React Router handle client-side routing.

### v1.2.0-stable — 15 June 2026

**Stable release for registrations, official messages, and core documents.**
- **Registration Infrastructure:** Created `/register` page with a live countdown timer and automatic time-aware unlock, handling individual/institutional registration redirects.
- **Brochure & Coming Soon Pages:** Added `/brochure` download page and `/coming-soon` redirect support for pending assets.
- **Terms of Use Page:** Added a fully-styled `/terms` page with a sticky scroll-spying TOC sidebar (linked in footer).
- **Official Messages Section:** Added a clean "Official Messages" grid to the About page for Principal, Faculty Advisors, and Conference Coordinators.
- **Contact Details Update:** Fully integrated email `shahinternationalmun@gmail.com` and phone contacts (`+91 98994 50122` & `+91 95822 30401`) on the Contact page and footer with clean, separate clickable links.
- **Address Formatting**: Corrected the school address to replace "Paschim Marg" with "Paschim Vihar".

### v1.0.0-stable — 8 June 2026

**Initial stable release.**

#### Site Structure
- Full site: Home, Committees, Secretariat, Contact, About, Privacy Policy
- React Router v6 with `ScrollToTop` SPA scroll-reset on route transitions
- Central `src/data.js` data model for all conference, secretariat, committee, timeline, and privacy policy content

#### Homepage
- Full-screen hero with stage-aware CTA logic (Stage A / B / C)
- Floating glassmorphic Snapshot stats bar overlapping the Hero
- Vertically-centred alternating Timeline layout
- Committees section — flat wrapping flex grid, "Agendas & Themes: To be announced" subtitle
- Secretariat section — top-two leader emphasis layout

#### Subpages
- **Committees:** Flat wrapping grid; committee agendas consolidated to page-level subtitle
- **Secretariat:** Role-based colour families (SG/DSG = vivid crimson, DG/DDG = dark crimson); card max-width constrained to 280px; phone number placeholder
- **Contact:** Instagram featured with gold-border glow and FEATURED badge; card order: Instagram → Email → Phone → Address; hero text updated to "Hosted by Shah International School"
- **About:** Two-column hero (copy + school logo panel); prominent Altior Group partner banner with logo, description, and CTA links; stats grid
- **Privacy Policy:** Complete rework — sticky TOC sidebar, 9 official sections, section-aware active tracking via IntersectionObserver, rich text rendering (bold + bullets), effective date and last updated metadata

#### Branding & Palette
- Primary highlight colour: `--gold` changed from amber `#F4AD12` to vivid crimson `#C0392B`
- Stat number gradient: `#F4AD12 → #C0392B` at 55% stop for visual balance
- All hardcoded gold rgba values updated across all CSS modules
- Secretariat homepage avatar colours synced with subpage role styles

#### UX Polish
- Mobile menu auto-dismisses on window resize to desktop width
- Footer elements centred on mobile
- `ScrollToTop` component resets scroll position on every route change

---

## 🔮 Upcoming

- Final brochure PDF integration
- Secretariat photographs
- Principal, Faculty Advisors, and Conference Coordinators message texts & photos
- Final committee agendas and official theme once confirmed

---

## 📄 License

MIT License

---

## 👨‍💻 Authors

**Jagrat Ahuja** — Lead Developer  
GitHub: https://github.com/jagratahuja  
Portfolio: https://jagratahuja.vercel.app

**Tathagat Singh** — Co-Developer  
Secretary General, SIPS MUN 2026
