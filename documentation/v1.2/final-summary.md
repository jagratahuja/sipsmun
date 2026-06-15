# SIPS MUN 2026 — Version 1.2 Final Summary

Version: 1.2
Date: 15 June 2026
Owner: Jagrat Ahuja

---

## What Was Built

### New Pages

| Route | File | Description |
|-------|------|-------------|
| `/register` | `src/pages/RegisterPage.jsx` | Countdown timer + auto-unlock registration page |
| `/brochure` | `src/pages/BrochurePage.jsx` | Brochure download page with placeholder |
| `/coming-soon` | `src/pages/ComingSoonPage.jsx` | Reusable placeholder page for unreleased content |
| `/terms` | `src/pages/TermsPage.jsx` | Full Terms of Use document with scroll-spying TOC |

### Updated Sections

| Area | Change |
|------|--------|
| **Hero Section** | Registration status banner + CTA routes to `/register` |
| **Final CTA** | Dynamically switches between pre-launch and post-launch content |
| **About Page** | Official Messages section with placeholder cards (Principal, Faculty Advisors, Conference Coordinators) |
| **Contact Page** | Email updated to `shahinternationalmun@gmail.com`, phone stays as placeholder |
| **Navbar** | Added "Register" link |
| **Footer** | Added "Register" and "Brochure" links |

### Data / Config

| Field | Value |
|-------|-------|
| `registration.openTime` | `2026-06-15T22:00:00+05:30` (15 June 2026, 10:00 PM IST) |
| `registration.formUrl` | `null` (awaiting Google Form link) |
| `conferenceContact.email` | `shahinternationalmun@gmail.com` |
| `conferenceContact.phone` | `null` (awaiting confirmation) |

---

## New Files Created

* `src/pages/RegisterPage.jsx`
* `src/pages/RegisterPage.module.css`
* `src/pages/BrochurePage.jsx`
* `src/pages/BrochurePage.module.css`
* `src/pages/ComingSoonPage.jsx`
* `src/pages/ComingSoonPage.module.css`
* `src/pages/TermsPage.jsx`
* `src/pages/TermsPage.module.css`

## Files Modified

* `src/data.js`
* `src/App.jsx`
* `src/sections/Hero.jsx`
* `src/sections/Hero.module.css`
* `src/sections/FinalCTA.jsx`
* `src/components/Navbar.jsx`
* `src/components/Footer.jsx`
* `src/pages/AboutPage.jsx`
* `src/pages/AboutPage.module.css`
* `src/pages/ContactPage.jsx`

---

## How Registration Works

1. Before 10:00 PM IST on 15 June 2026:
   * Hero shows "Delegate Applications Open 15 June 2026" banner
   * Hero CTA says "Delegate Applications Opening Soon" → routes to `/register`
   * `/register` page shows a live countdown timer
   * Final CTA says "Stay in the Loop"

2. After 10:00 PM IST on 15 June 2026:
   * Hero shows "Applications Now Open" banner (green)
   * Hero CTA says "Apply Now" → routes to `/register`
   * `/register` page shows "Delegate Applications Are Now Open" with Apply button
   * Final CTA says "Ready to Represent?"

3. If `registration.formUrl` is still `null`:
   * Apply Now button routes to `/coming-soon` with a custom message
   * Once the Google Form link is added, it opens the form directly

---

## How to Update Assets Later

| Asset | Where to Update |
|-------|----------------|
| Google Form link | `registration.formUrl` in `src/data.js` |
| Brochure PDF | `brochurePdf` variable in `src/pages/BrochurePage.jsx` |
| Principal's message + photo | Message cards array in `src/pages/AboutPage.jsx` |
| Faculty Advisors' details | Same as above |
| Conference Coordinators' details | Same as above |
| Conference theme | `conference.theme` in `src/data.js` |
| Phone number | `conferenceContact.phone` in `src/data.js` |

---

## Build Status

* `vite build` — 0 errors, 431 modules transformed
* Production bundle: ~358 KB JS (114 KB gzipped), ~67 KB CSS (11 KB gzipped)

---

## Remaining Blockers

* **Google Form link** — the only true blocker for full registration functionality
* Everything else works with placeholders and can be swapped in without code changes
