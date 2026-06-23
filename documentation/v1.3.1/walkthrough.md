# SIPS MUN v1.3.1 — SEO, Accessibility, Images, Security & AI Discoverability

## Overview

Version 1.3.1 addresses SEO compliance, accessibility heading hierarchy, image optimization, security hardening, and AI discoverability — all without altering the visual design or existing functionality.

---

## Changes

### SEO

#### robots.txt (`public/robots.txt`) — NEW
- Standard `User-agent: * / Allow: /` directive
- Includes `Sitemap:` reference to `https://www.sipsmun.in/sitemap.xml`
- Passes Lighthouse robots.txt validation

#### sitemap.xml (`public/sitemap.xml`) — NEW
- XML sitemap covering all 9 public routes
- Uses canonical `https://www.sipsmun.in` base URLs
- Priority-weighted: Home (1.0), Register (0.9), About/Committees (0.8), Secretariat/Contact (0.7), Brochure (0.6), legal pages (0.3)

#### index.html — MODIFIED
- Added `<link rel="canonical" href="https://www.sipsmun.in/" />`
- Added Open Graph meta tags: `og:type`, `og:title`, `og:description`, `og:url`, `og:site_name`
- Added Twitter Card meta tags: `twitter:card`, `twitter:title`, `twitter:description`

---

### Accessibility — Heading Hierarchy

#### Hero.jsx (`src/sections/Hero.jsx`) — MODIFIED
- **Problem:** HomePage lacked an `<h1>` element — the Hero section used `<span>` elements for "SIPS MUN" and "2026"
- **Fix:** Wrapped title content in `<h1>`, moved "2026" as a child `<span>` inside it
- Visual appearance preserved via existing `.titleMain` CSS class

#### Hero.module.css (`src/sections/Hero.module.css`) — MODIFIED
- Added `display: block` to `.titleYear` so "2026" renders on its own line within the `<h1>`

#### Footer.jsx (`src/components/Footer.jsx`) — MODIFIED
- **Problem:** `<h4>` elements ("Navigation", "Connect", "The Venue") skipped h2/h3 levels, violating sequential heading hierarchy
- **Fix:** Changed to `<p>` elements — footer column titles are visual labels, not semantic document headings
- Same CSS class retained — zero visual change

---

### Image Optimization

All 6 `<img>` elements now have `width`, `height`, and `alt` attributes to prevent Cumulative Layout Shift (CLS):

| Component | Image | Dimensions Added |
|-----------|-------|------------------|
| `Hero.jsx` | Altior logo | `width="128" height="155"` |
| `AboutPage.jsx` | School logo | `width="1280" height="1280"` |
| `AboutPage.jsx` | Altior logo | `width="128" height="155"` |
| `Navbar.jsx` | School logo | `width="1280" height="1280"` |
| `Footer.jsx` | School logo | `width="1280" height="1280"` |
| `Footer.jsx` | Altior logo | `width="128" height="155"` |

#### Outstanding Opportunity
- `School Logo-Photoroom.png` is **1,035 KB** (1280×1280 PNG) but displayed at 36–120px — converting to WebP and resizing to 512×512 would save ~900 KB

---

### AI Discoverability

#### llms.txt (`public/llms.txt`) — NEW
- Comprehensive conference information for AI crawlers/agents
- Includes: conference dates, venue, all 5 committee names, all page URLs, contact details
- Content sourced from `src/data.js`

---

### Security Headers

#### vercel.json — MODIFIED
Added 5 production-safe HTTP security headers:

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Frame-Options` | `DENY` | Prevents clickjacking |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Controls referrer info leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Restricts browser APIs |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS |

**Note:** Content-Security-Policy intentionally omitted — would require allowlisting Vercel Analytics, Speed Insights, Google Fonts, and framer-motion inline styles. Misconfiguration risk outweighs benefit at this stage.

---

## Files Changed

| File | Status | Summary |
|------|--------|---------|
| `public/robots.txt` | NEW | Search engine crawl directives |
| `public/sitemap.xml` | NEW | XML sitemap with 9 routes |
| `public/llms.txt` | NEW | AI discoverability file |
| `index.html` | MODIFIED | Canonical URL, OG tags, Twitter Card |
| `vercel.json` | MODIFIED | 5 security headers added |
| `package.json` | MODIFIED | Version bumped to 1.3.1 |
| `src/sections/Hero.jsx` | MODIFIED | Added `<h1>`, added img dimensions |
| `src/sections/Hero.module.css` | MODIFIED | `display: block` on `.titleYear` |
| `src/components/Footer.jsx` | MODIFIED | `h4` → `p`, added img dimensions |
| `src/components/Navbar.jsx` | MODIFIED | Added img dimensions |
| `src/pages/AboutPage.jsx` | MODIFIED | Added img dimensions |
| `README.md` | MODIFIED | v1.3.1 entry, updated project structure |

---

## Verification

- ✅ `npm run build` — succeeds with no errors (1.86s)
- ✅ `robots.txt`, `sitemap.xml`, `llms.txt` all present in `dist/`
- ✅ All routes preserved — no routing changes
- ✅ Vercel static file serving takes precedence over SPA rewrites
- ✅ No visual changes to any page
