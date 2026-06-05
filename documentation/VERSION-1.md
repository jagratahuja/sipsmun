# SIPS MUN Website — Documentation Version 1

Date: 2026-06-06
Author: Automated changelog (manual review rounds 1–3)

## Purpose
This file records the initial implementation and all manual-review-driven changes made during development up to and including the Round 3 edits. The `documentation` folder was empty when this work began; this is Version 1 capturing what we built.

---

## High-level summary
- Project: SIPS MUN 2026 marketing website built with React + Vite.
- Work completed: full site structure, routes, components, pages, styles and content wiring, multiple iterative manual review rounds, palette experiment, and build verification.
- Verification: multiple successful production builds (`npm run build`) after each major change.

---

## What was added (new files)
- `src/pages/AboutPage.jsx` — placeholder About page and route.
- `src/pages/PrivacyPolicyPage.jsx` — placeholder privacy route.
- `public/assets/School Logo-Photoroom.png` — school logo copied to public assets for reliable referencing.
- `documentation/VERSION-1.md` — this changelog (you are reading it).

---

## Files edited (major edits and purpose)
Below are the primary files changed and a brief description of the change made to each.

- `index.html` — font and favicon/logo references were verified to use public assets.
- `package.json` — build/dev scripts left intact; builds were run to verify.
- `src/index.css` — global CSS variables and theme tokens. (Experiment: swapped `--gold` and `--crimson` for a palette test and preserved Resources colors locally.)
- `src/data.js` — site data model: conference metadata, `stats` labels altered (`Schools To Be Invited`), committees array updated (removed top-right UNEP class tag, added press categories), secretariat entries (core/heads/usgs) and timeline accents.

Pages & Sections
- `src/App.jsx` — routes and new `/about`, `/privacy-policy` placeholders wired.
- `src/main.jsx` — application bootstrap unchanged.
- `src/sections/Hero.jsx` & `Hero.module.css` — hero simplifications and visual polish across review rounds.
- `src/sections/Snapshot.jsx` & `Snapshot.module.css` — counters; `Schools To Be Invited` label applied.
- `src/sections/Overview.jsx` — minor content adjustments.
- `src/sections/CommitteesSection.jsx` & `CommitteesSection.module.css` — removed difficulty tags, moved bilingual pill, replaced IP top-right pill with category chips, and implemented centered 3-over-2 layout for five committees.
- `src/pages/CommitteesPage.jsx` & `CommitteesPage.module.css` — same committee behavior on dedicated page (3 + 2 rows, categories shown without "Categories:" label).
- `src/sections/SecretariatSection.jsx` & `SecretariatSection.module.css` — homepage core-team layout updated to show two larger leaders on the top row and three smaller below; leader card sizing and centering adjusted.
- `src/pages/SecretariatPage.jsx` & `SecretariatPage.module.css` — full secretariat page: role color families, leader emphasis (SG/DG), centered titles, group headings centered, and resolved role-based style mapping.
- `src/pages/ContactPage.jsx` & `ContactPage.module.css` — contact details wired: Google Maps link, school website, address; contact layout reflowed to show Address (full width) → Email/Phone/Instagram → School Website + Directions centered on a bottom row; cards centered and constrained for visual balance.
- `src/components/Navbar.jsx` & `Navbar.module.css` — logo, About link, mobile behavior verified.
- `src/components/Footer.jsx` & `Footer.module.css` — footer nav and branding; moved `v1.0` version tag to the left side per request.
- `src/sections/Timeline.jsx` & `Timeline.module.css` — timeline cards and accent colors.
- `src/sections/Resources.module.css` — kept original palette during the palette experiment (local CSS variable override).
- Misc: `src/components/Footer.module.css` (moved version left), small polish to `FinalCTA`, `Overview`, `Snapshot`, and other smaller sections across rounds.

---

## Palette experiment
- Per user request, swapped `--gold` and `--crimson` at root (`src/index.css`) for a visual experiment across the site.
- To preserve the Resources section's original appearance, `src/sections/Resources.module.css` contains an override restoring the original crimson/gold values locally.
- The experiment is reversible by restoring the original variable values in `src/index.css`.

---

## Build and verification
- Multiple `npm run build` executions completed successfully. Example outputs showed successful bundling and dist generation.

---

## Pending / To be provided later
(Recorded in `documentation/pending.md`)
- Final conference name / theme (if changes needed).
- Final privacy policy content.
- Brochure PDF and registration assets.
- Official contact email and phone number.
- Detailed About page content to replace placeholder.
- Third-party company reference (added as pending item to `documentation/pending.md`).

---

## Notes on process and guidelines followed
- Changes were applied incrementally with small, surgical patches to avoid large diffs and regressions.
- Production builds were run after batches of edits to verify compile-time safety.
- Styling changes respect existing CSS module structure and global tokens where possible.
- Placeholders were intentionally left where the official content (email, phone, privacy text) is required.

---

## Next recommended actions (optional)
- Provide the final About page content so I can replace the placeholder and lock the route.
- Supply official contact email and phone to update `src/pages/ContactPage.jsx`.
- Decide whether to keep the palette experiment; if not, I can revert `src/index.css`.
- Commit changes to a feature branch and push to remote (I can do this if you want).

---

## End of Version 1
This document captures the completed work up to 2026-06-06. For subsequent changes, create a new VERSION-2.md or append to this file with timestamps and short diffs.
