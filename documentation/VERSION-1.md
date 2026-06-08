# SIPS MUN Website — Documentation Version 1

Date: 8 June 2026
Version Tag: **v1.0.0-stable**
Authors: Jagrat Ahuja & Tathagat Singh

## Purpose
This file records the initial implementation and all manual-review-driven changes made during development through Revision Round 1. This is the first stable release of the SIPS MUN 2026 website.

---

## High-level summary
- Project: SIPS MUN 2026 marketing website built with React + Vite.
- Work completed: full site structure, routes, components, pages, styles and content wiring, multiple iterative manual review rounds, complete palette confirmation, and build verification.
- Final stable version tagged as `v1.0.0-stable` on 8 June 2026.

---

## What was added (new files)
- `src/pages/AboutPage.jsx` — About page with prominent Altior Group partner banner.
- `src/pages/PrivacyPolicyPage.jsx` — Full privacy policy with sticky TOC sidebar.
- `src/components/ScrollToTop.jsx` — SPA scroll-reset component on route transitions.
- `public/assets/School Logo-Photoroom.png` — school logo.
- `documentation/VERSION-1.md` — this changelog.
- `documentation/revision_round_1_changes.md` — detailed change log for Revision Round 1.

---

## Files edited (major edits and purpose)
Below are the primary files changed and a brief description of the change made to each.

- `index.html` — font and favicon/logo references verified using public assets.
- `package.json` — build/dev scripts left intact; builds verified.
- `src/index.css` — global CSS variables and theme tokens. Primary highlight colour (`--gold`) changed from amber `#F4AD12` to vivid crimson `#C0392B`. `--gold-light` updated to `#D45A50`. `--border-gold` updated. All changes are intentional and confirmed for v1.0.0-stable.
- `src/data.js` — site data model: conference metadata, committee data, secretariat entries, timeline, and expanded 9-section privacy policy array.

Pages & Sections
- `src/App.jsx` — routes and `ScrollToTop` wrapper integrated.
- `src/sections/Hero.jsx` & `Hero.module.css` — hero simplifications and visual polish.
- `src/sections/Snapshot.jsx` & `Snapshot.module.css` — floating glassmorphic stats bar; stat numbers use gold-to-crimson gradient.
- `src/sections/Overview.jsx` — updated to official conference description copy.
- `src/sections/CommitteesSection.jsx` & `CommitteesSection.module.css` — flat wrapping grid, page-level agenda subtitle.
- `src/sections/SecretariatSection.jsx` — role colour palette synced with subpage; SG/DSG in vivid crimson.
- `src/sections/Timeline.jsx` & `Timeline.module.css` — vertically-centred alternating layout.
- `src/sections/Resources.module.css` — local `--gold` override updated to match global palette.
- `src/pages/CommitteesPage.jsx` & `CommitteesPage.module.css` — flat wrapping grid on dedicated page.
- `src/pages/SecretariatPage.jsx` & `SecretariatPage.module.css` — role colour families, 280px card constraint, phone placeholder.
- `src/pages/ContactPage.jsx` & `ContactPage.module.css` — card reorder, Instagram feature, hero text update, mobile gap fix.
- `src/pages/AboutPage.jsx` & `AboutPage.module.css` — prominent Altior partner banner with logo and CTA links; stat gradient applied.
- `src/pages/PrivacyPolicyPage.jsx` & `PrivacyPolicyPage.module.css` — complete rewrite: sticky TOC, 9 sections, IntersectionObserver active tracking, rich body renderer.
- `src/components/Navbar.jsx` — mobile menu auto-dismiss on resize.
- `src/components/Footer.jsx` & `Footer.module.css` — credits updated; mobile centering.

---

## Colour Palette (Confirmed v1.0.0-stable)
| Token | Hex | Usage |
|-------|-----|-------|
| `--crimson` | `#6E1D19` | Structural accents, labels, borders |
| `--gold` | `#C0392B` | Primary highlights, active states, CTAs |
| `--ivory` | `#FEFDFC` | Primary text |
| `--burgundy` | `#4A0F0C` | Deep background accents |
| `--charcoal` | `#121212` | Page background |

Stat number gradient: `#F4AD12 → #C0392B` at 55% stop.

---

## Build and verification
- Multiple `npm run build` executions completed successfully throughout development.
- Dev server (`npm run dev`) verified on all pages before tagging stable.

---

## Pending / To be provided later
(See `documentation/pending.md` for the full list)
- Official conference theme.
- Contact email and phone number.
- Committee agendas.
- Brochure PDF and registration assets.
- Secretariat photographs.
- Final legal review of Privacy Policy.

---

## Next recommended actions
- Push `v1.0.0-stable` tag to remote.
- Deploy to Vercel production.
- Supply official contact email and phone when available.
- Confirm conference theme so About page copy and committee agendas can be finalised.

---

## End of Version 1
This document captures the completed work through 8 June 2026 (v1.0.0-stable). For subsequent changes, append to this file or create VERSION-2.md with timestamps and short diffs.
