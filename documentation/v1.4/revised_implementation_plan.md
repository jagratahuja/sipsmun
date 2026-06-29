# SIPSMUN 2026 — Brochure Experience Redesign

## Design Rationale

The current `/brochure` page is architecturally honest: it shows a PDF. But honesty is not the same as excellence. The brochure page should be the page you send to a school principal who's deciding whether to register 15 delegates. It should be the page a student shares in a WhatsApp group that makes everyone say *"we need to go to this."*

The redesign treats the brochure page as a **product launch page** — the conference is the product, the brochure is the proof.

### Core Insight

The PDF brochure is dense, well-designed, and information-rich. But forcing users to download or scroll a PDF to understand the conference is a friction point. The website should **extract the emotional and informational essence** of the brochure and present it as a native web experience — then offer the brochure as a downloadable artifact for deeper reading.

### Design Principles

1. **Conference first, document second.** Lead with *what* SIPSMUN is, not *where* the PDF is.
2. **Narrative scroll.** Each scroll reveals a new layer of the conference. The page tells a story.
3. **Mobile-native prestige.** Every section must feel intentional on a 375px screen. Instagram-discovery users will arrive here.
4. **Conversion gravity.** Every section quietly pulls toward "Register" or "Download Brochure."
5. **SIPSMUN identity, not generic MUN.** Dark, warm, serif-forward, with the crimson-gold-ivory palette. No cold blues. No startup gradients.

---

## Information Architecture

The page unfolds in **8 distinct narrative beats**, each answering a question the visitor has:

| # | Section | Question Answered | Emotional Beat |
|---|---------|-------------------|----------------|
| 1 | **Cinematic Hero** | *What is this?* | Awe, prestige |
| 2 | **Conference Pulse** | *How big is it?* | Scale, legitimacy |
| 3 | **The Story** | *Why should I care?* | Purpose, belonging |
| 4 | **Committees Spotlight** | *What will I do?* | Excitement, specificity |
| 5 | **The Experience** | *What's it like?* | Immersion, anticipation |
| 6 | **Key Details** | *Logistics?* | Clarity, trust |
| 7 | **The Brochure** | *Where's the full info?* | Satisfaction, action |
| 8 | **Final Conversion** | *What now?* | Urgency, action |

---

## User Journey

```
Landing → "This looks premium"
  ↓
Hero cinematic title + date + orbs
  ↓
Stats bar (300+ delegates, 5 committees, 30+ schools, 2 days)
  ↓
"SIPS MUN is a two-day conference..." — emotional context
  ↓
Committee cards with agendas — "this is what I'll debate"
  ↓
Experience highlights (networking, awards, etc.) — "I want to be there"
  ↓
Quick details grid (venue, dates, fees, dress code, deadline)
  ↓
Brochure download section with PDF preview thumbnail
  ↓
Final CTA — Register Now / Download Brochure
```

---

## Component Structure

```
BrochurePage.jsx
├── BrochureHero          — Cinematic full-viewport opening
├── BrochurePulse         — Animated stats counter bar
├── BrochureStory         — Narrative "about" block
├── BrochureCommittees    — Horizontal-scroll committee cards
├── BrochureExperience    — Grid of experience highlights
├── BrochureDetails       — Clean 2×3 info grid
├── BrochureDownload      — PDF thumbnail + download/share CTAs
└── BrochureConvert       — Final urgency CTA strip
```

All sections are defined inline within `BrochurePage.jsx` and styled via `BrochurePage.module.css`. No new component files needed — this keeps the page self-contained and avoids fragmenting the architecture.

---

## Visual Hierarchy

### Typography Scale (using existing `--font-heading` / `--font-body`)

| Element | Size | Weight | Font |
|---------|------|--------|------|
| Hero title | `clamp(72px, 14vw, 140px)` | 400 | Instrument Serif |
| Hero subtitle | `14px` | 600 | Inter |
| Section headings | `clamp(36px, 6vw, 64px)` | 400 | Instrument Serif |
| Section labels | `12px` uppercase | 600 | Inter |
| Body text | `17–18px` | 400 | Inter |
| Detail labels | `11–12px` uppercase | 600 | Inter |
| Detail values | `15–16px` | 500 | Inter |

### Color Usage

| Element | Token |
|---------|-------|
| Background | `--charcoal` to `--charcoal-2` gradients |
| Accent text | `--gold` / `--gold-light` |
| Primary text | `--ivory` |
| Secondary text | `--text-secondary` |
| Borders | `--border` |
| Highlight accents | `--crimson` / `--crimson-light` |
| Card surfaces | `rgba(253,251,247, 0.03)` glass |

### Motion (using Framer Motion, matching existing patterns)

- `whileInView` with `once: true` for scroll reveals
- Staggered `delay: i * 0.1` for list items
- Ease: `[0.16, 1, 0.3, 1]` (existing transition curve)
- No parallax, no scroll hijacking — smooth and respectful

---

## Proposed Implementation

### Section 1: Cinematic Hero

Full-viewport. Three animated orbs (matching Hero.jsx pattern). Large serif "SIPS MUN" text with italic year. Conference dates. A subtle scroll indicator (animated chevron).

No CTA buttons here. The hero's job is atmosphere, not conversion.

---

### Section 2: Conference Pulse

Reuses the exact Snapshot counter pattern. Four stats: `300+ Delegates`, `30+ Schools`, `5 Committees`, `2 Days`. Glassmorphism card bar, backdrop-blur, border glow.

---

### Section 3: The Story

Centered typographic block. Section label ("About the Conference"), large heading with accent word, and a 2–3 sentence body. Mirrors the Overview.jsx pattern exactly.

---

### Section 4: Committees Spotlight

Horizontal scrolling row of committee cards (on mobile; grid on desktop). Each card shows: abbreviation (large serif), full name, and the agenda text. Bilingual/class tags preserved. Cards use the existing glass-card pattern.

---

### Section 5: The Experience

A 2×2 grid (on desktop; stack on mobile) of experience highlight cards:
- **Diplomatic Simulation** — Represent nations, negotiate resolutions
- **Skill Development** — Public speaking, critical thinking, research  
- **Networking** — Connect with delegates from 30+ schools
- **Recognition** — Awards for outstanding delegates

Each card has a subtle icon, heading, and one-line description.

---

### Section 6: Key Details

A clean 2×3 grid (3×2 on mobile) with conference logistics:
- Venue
- Dates  
- Registration Deadline
- Fees (Institutional / Individual)
- Dress Code (Day 1 / Day 2)
- Contact Email

Each item has a small label and a value. Clean, scannable, no icons clutter.

---

### Section 7: The Brochure

This is where the PDF lives — but framed as a **premium document**, not a viewer.

- Section heading: "The Official Brochure"
- A description: "Everything you need — committees, agendas, guidelines, and logistics — in one comprehensive document."
- Two CTAs side by side: **Download PDF** (primary) and **Share** (secondary)
- Below: the full scrollable PDF viewer (react-pdf, all pages, existing pattern)

The PDF is positioned as supporting material, not the centerpiece.

---

### Section 8: Final Conversion

A clean strip with urgency:
- "Registration closes 20 July, 2026"
- Two buttons: **Register Now** (primary) / **Back to Home** (secondary)

---

## Open Questions

> [!IMPORTANT]
> **Committee card interaction**: Should the committee cards on this page link to the `/committees` page, or should they be purely informational? Linking would add navigation depth; keeping them static keeps users on the conversion funnel.

> [!IMPORTANT]  
> **PDF viewer placement**: The plan places the full PDF viewer *deep* in the page (Section 7). An alternative approach is to remove the inline PDF viewer entirely and rely solely on the download button, which would dramatically simplify the page and reduce load time. Preference?

---

## Verification Plan

### Automated Tests
- `npm run build` — no build errors

### Manual Verification
- Mobile viewport (375px) — all sections stack cleanly
- Desktop viewport (1440px) — proper max-widths, centered content
- PDF viewer loads all pages on scroll
- Share functionality works
- All links point correctly (`/register`, `/committees`)
