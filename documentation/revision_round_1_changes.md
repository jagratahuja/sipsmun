# Revision Round 1 Changes — SIPS MUN 2026

Date: 8 June 2026
Version Tag: v1.0.0-stable

## Summary of Changes

A full round of visual reviews, UX fixes, styling polish, and content rework based on manual page-by-page reviews. All major subpages reviewed and updated. Final colour palette confirmed. Documentation updated.

---

## Files Modified

### Core
* `src/index.css`
* `src/data.js`

### Components
* `src/components/ScrollToTop.jsx` *(New)*
* `src/components/Navbar.jsx`
* `src/components/Footer.jsx`
* `src/components/Footer.module.css`

### Homepage Sections
* `src/sections/Overview.jsx`
* `src/sections/Snapshot.module.css`
* `src/sections/Timeline.jsx`
* `src/sections/Timeline.module.css`
* `src/sections/CommitteesSection.jsx`
* `src/sections/CommitteesSection.module.css`
* `src/sections/SecretariatSection.jsx`
* `src/sections/Resources.module.css`

### Pages
* `src/pages/SecretariatPage.jsx`
* `src/pages/SecretariatPage.module.css`
* `src/pages/CommitteesPage.jsx`
* `src/pages/CommitteesPage.module.css`
* `src/pages/ContactPage.jsx`
* `src/pages/ContactPage.module.css`
* `src/pages/AboutPage.jsx`
* `src/pages/AboutPage.module.css`
* `src/pages/PrivacyPolicyPage.jsx` *(Complete rewrite)*
* `src/pages/PrivacyPolicyPage.module.css` *(Complete rewrite)*

### Documentation
* `documentation/pending.md`
* `documentation/revision_round_1_changes.md`
* `documentation/info.md`
* `README.md`

---

## Details of Fixes

### 1. Global Core Styles & Branding

* **CSS Color Variables:** Corrected swapped `--crimson` (#6E1D19) and `--gold` (#F4AD12) values from the initial palette experiment.
* **Palette Shift — Gold → Crimson Red:** Changed `--gold` from amber `#F4AD12` to vivid crimson `#C0392B` and `--gold-light` to `#D45A50`. Updated `--border-gold` to `rgba(192, 57, 43, 0.3)`. All hardcoded `rgba(244, 173, 18, ...)` values updated across all CSS modules.
* **Stat Number Gradient:** Applied a `#F4AD12 → #C0392B` (gold-to-crimson) text gradient with a 55% stop on all stat number displays so neither colour dominates visually.
* **Resources Override:** Updated `Resources.module.css` local `--gold` override to match the new global value.
* **Timeline Accent:** Updated `data.js` Conference Day 2 accent from `#F4AD12` to `#C0392B`.

### 2. Homepage Adjustments

* **Overview Copy:** Updated the conference introduction paragraph to the official host statement.
* **Snapshot Stats Bar:** Redesigned to a floating glassmorphic card overlapping the bottom of the Hero section.
* **Timeline:** Converted to a vertically-centred alternating layout on desktop, collapsing to a single column on mobile.
* **Committees Grid:** Flattened to a single wrapping flex loop; individual committee agendas removed and replaced with a page-level "Agendas & Themes: To be announced" subtitle.

### 3. Secretariat Subpage

* **Core Card Sizing:** Constrained SG/DSG card widths to `280px` on desktop and tablet to resolve stretching bug.
* **Role Colour Fix:** Homepage `SecretariatSection` `rolePalette` synced with subpage `roleStyles` so colours match exactly across both views.
* **Role Colours — Palette Update:** SG/DSG avatars updated from gold (`#F4AD12`) to vivid crimson (`#C0392B`) following the global palette change.

### 4. Contact Subpage

* **Hero Text:** Label changed to "Hosted by Shah International School"; subtitle updated to "Use the link below for location, school information and official updates".
* **Content Clean-up:** Removed redundant `.context` and `.notice` blocks from under the hero.
* **Card Reorder:** Instagram → Email → Phone → Address (full-width).
* **Instagram Feature:** Gold-border glow, warm gradient background, and "FEATURED" pill badge on the Instagram card.
* **Mobile Spacing:** Uniform `16px` gap between cards on mobile viewports.
* **Instagram Card Glow:** Updated hardcoded rgba gold glow to crimson `rgba(192, 57, 43, ...)`.

### 5. About Subpage

* **Altior Partner Banner:** Replaced the small bottom footnote card with a full-width featured banner: crimson-to-gold gradient background, actual Altior logo, description paragraph, "Visit Altior" (solid) and "Altior on Instagram" (ghost) CTA buttons. Positioned directly after the conference intro, before the stats.
* **"Conference Partner" Badge:** Removed at user request to keep the banner clean.
* **Stat Numbers:** Applied the gold-to-crimson gradient on About page stat numbers, consistent with the homepage Snapshot.

### 6. Privacy Policy Subpage — Complete Rework

* **Layout:** Two-column layout with a **sticky table-of-contents sidebar** and a single-column document on the right. Sidebar highlights the active section using `IntersectionObserver`.
* **Hero:** Pill-style label badge, large `112px` heading, subtitle, metadata badges (Hosted by, Effective Date, Last Updated).
* **Notice Banner:** Replaced placeholder disclaimer with professional working-policy statement.
* **Content:** Expanded from 7 to 9 official policy sections in `data.js`:
  1. Introduction & Scope
  2. Information We Collect
  3. How We Use Your Information
  4. Data Sharing & Disclosure *(new)*
  5. Third-Party Services & Links
  6. Privacy of Minors *(new — important for school event)*
  7. Data Security
  8. Your Rights *(new)*
  9. Updates to This Policy
* **Rich Body Rendering:** Custom `PolicyBody` and `InlineText` components render `\n\n` as paragraph breaks and `**bold**` inline.
* **Metadata:** Effective Date: 8 June 2026 / Last Updated: 8 June 2026.
* **Section count badge:** Removed (not appropriate for a legal document).
* **Contact footer:** Updated to professional wording with note that additional contact details are forthcoming.

### 7. Navigation & Layout UX Polish

* **SPA Scroll Reset:** `ScrollToTop` component resets scroll on every route transition.
* **Mobile Menu Dismissal:** Window resize handler auto-dismisses mobile nav and restores page overflow.
* **Mobile Footer Centering:** All footer elements centered on screens under 640px.
* **Footer Credits:** Updated to "Built with ♥ by Jagrat Ahuja and Tathagat Singh".

---

## Version

`v1.0.0-stable` — First stable release. All pages reviewed, colour palette confirmed, documentation complete.
