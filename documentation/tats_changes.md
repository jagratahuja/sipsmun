# TATS Changes - SIPS MUN 2026 Subpages

Date: 2026-06-07

## Files Modified

* `src/data.js`
* `src/pages/AboutPage.jsx`
* `src/pages/AboutPage.module.css`
* `src/pages/ContactPage.jsx`
* `src/pages/ContactPage.module.css`
* `src/pages/PrivacyPolicyPage.jsx`
* `src/pages/PrivacyPolicyPage.module.css`
* `documentation/pending.md`

## Files Added

* `documentation/tats_changes.md`

## Features Added

* Added centralized school, Altior Group, conference contact, and privacy policy data in `src/data.js`.
* Replaced the generic About page with a conference-focused page for the first edition of SIPS MUN 2026.
* Added school logo usage on the About page while keeping Shah International School as the primary institutional identity.
* Replaced the placeholder Privacy Policy page with a structured policy covering:
  * Introduction
  * Information Collection
  * Information Usage
  * Third-Party Services
  * Data Security
  * Contact Information
  * Policy Updates
* Improved Contact page hierarchy with a conference enquiry intro, clearer confirmed links, and a dedicated Instagram update notice.

## Content Updated

* About page now explains SIPS MUN 2026 as a first-edition Model United Nations conference hosted by Shah International School.
* About page includes confirmed conference scale: expected delegates, schools to be invited, committees, and conference days.
* Altior Group is referenced only as the supporting partner, with website and Instagram links, without making it visually dominant.
* Contact page now uses centralized school address, directions, school website, Instagram, email, and phone data.
* Privacy Policy page now includes responsible working copy instead of a "Coming Soon" placeholder.

## Assumptions Made

* SIPS MUN 2026 may collect delegate, school, parent, faculty coordinator, and visitor information once registration or enquiry workflows are finalized.
* Vercel Analytics and Vercel Speed Insights are treated as third-party services because they are included in `src/App.jsx`.
* Direct conference email and phone are not yet official, so they remain unavailable placeholders.
* Final legal and school review of the Privacy Policy is still required before launch.

## Documentation Updated

* `documentation/pending.md` now records:
  * Final legal/school review of the Privacy Policy page is pending.
  * Final data collection workflow is pending.
  * Final privacy/contact email is pending.
  * About page no longer has generic placeholder copy, but final theme-specific copy remains pending until the theme is confirmed.
