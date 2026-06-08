## Still Pending

* Final conference theme (currently `null` in `src/data.js`).
* Official contact email and phone number (currently `null` in `src/data.js`).
* Secretariat photographs (currently using initials-based avatars).
* Brochure PDF and registration assets.
* Campus/venue photographs.
* Final legal/school review of the Privacy Policy before delegate registration opens.
* Final confirmation of data collection workflow (forms, registration platform).
* Committee agendas (all currently `null` in `src/data.js`).
* Detailed biography copy for SG, DG, DSG, DDG (placeholder phone numbers currently shown).
* Third-party company reference for MUN partnership — Altior Group is confirmed but final logo approval pending.

---

## Now Resolved

* Swapped CSS variables in `index.css` corrected so `--crimson` and `--gold` hex codes match literal colors.
* SPA page scroll reset on page transition (integrated `ScrollToTop` router component).
* Mobile menu escape state lock on window resize dismissed.
* Centered footer layout and elements on mobile devices.
* Homepage Overview paragraph updated to the official text.
* Snapshot stats bar redesigned to be a premium glassmorphic overlay card.
* Timeline redesigned to be vertically centered (middle indented) with alternating left/right milestones on desktop.
* Secretariat page leadership cards constrained to 280px on desktop and colours swapped (SG/DSG to vivid crimson, DG/DDG to dark crimson).
* Secretariat homepage section colours synced to match the subpage role palette.
* Contact page hero texts updated, redundant copy sections removed, and cards reordered (Instagram first).
* Instagram contact card highlighted with a crimson glow, warm gradient background, and a "FEATURED" badge.
* Contact page mobile card layout gaps adjusted to a uniform 16px.
* Google Maps URL for the Directions button.
* Official school website URL.
* Full school address.
* About page Altior Group partner section promoted to a prominent full-width banner with logo and CTA links.
* Privacy Policy page completely reworked — 9 official sections, sticky TOC sidebar, section-aware highlighting, professional legal copy.
* Primary highlight colour (`--gold`) changed from amber `#F4AD12` to vivid crimson `#C0392B` across the entire site.
* Stat number gradient updated to gold → crimson (`#F4AD12 → #C0392B` at 55%) for visual balance.
* Footer credits updated to: "Built with ♥ by Jagrat Ahuja and Tathagat Singh".
* Version tagged as `v1.0.0-stable`.

---

## Placeholders Found In Code

* `src/pages/ContactPage.jsx`: `Email` and `Phone` values are `null` → renders as "Coming Soon".
* `src/pages/SecretariatPage.jsx`: Leader phone numbers display as "Phone number coming soon".
* `src/sections/FinalCTA.jsx`: Stage A uses only the Instagram CTA; secondary button is intentionally empty.
* `src/data.js`: Brochure release and applications-open timeline items show "Coming Soon".
* `src/data.js`: `conference.theme` is `null` — theme will be added once officially confirmed.
* `src/data.js`: All committee `agenda` fields are `null`.
* `src/pages/AboutPage.jsx`: Theme-specific copy on the About page is pending theme confirmation.
* `src/pages/PrivacyPolicyPage.jsx`: Final legal review still required before delegate registration opens.
