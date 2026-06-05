# SIPS MUN 2026 | Website Planning Document V1

---

## 📋 Project Overview
The SIPS MUN 2026 website will serve as the official digital presence of the conference. It should feel like a modern conference platform rather than a traditional school event website.

### Primary Objectives
* Establish credibility
* Present conference information
* Support brochure distribution
* Support delegate registrations
* Direct users to Instagram and official resources
* Provide a premium first impression

---

## 🎨 Design Philosophy

### Core Values & Style
* **Core Values:** Professionalism, Exclusivity, Diplomacy
* **Design Style:** Apple-inspired, Minimalist, Premium, Mobile-first, Motion-heavy, Dark-first

### ❌ Avoid
* Walls of text
* Generic MUN website layouts
* Stock diplomatic imagery
* Overcrowded pages
* Excessive colors

---

## 🆔 Brand System

### Color Palette
* **Primary Colors:** 
  * Crimson: `#6E1D19`
  * Gold: `#F4AD12`
  * Ivory: `#FEFDFC`
* **Supporting Colors:** 
  * Dark Burgundy: `#4A0F0C`
  * Diplomatic Purple: `#511E42`
  * Premium Charcoal: `#121212`

### Typography
* **Headings:** Bebas Neue
* **Body:** Inter

---

## 🗺️ Website Structure

### Launch Navigation
* `Home`
* `Committees`
* `Secretariat`
* `Contact`
*(Additional pages may be added later.)*

---

## 🏠 Homepage Specification

### Section 1 — Hero
* **Content:** Conference Name, Conference Dates, Venue, Primary CTA, Secondary CTA
* **Primary CTA Logic:**
  * **Stage A:** Explore Conference
  * **Stage B:** Download Brochure
  * **Stage C:** Apply Now
* **Secondary CTA:** Instagram
* **Visual Style:** Full-screen hero, large typography, premium gradients, motion effects, abstract diplomatic visuals.

### Section 2 — Conference Overview
* **Content:** Short conference introduction.
* **Length:** Maximum 50–75 words.
* **Purpose:** Explain the conference in one concise statement.

### Section 3 — Conference Snapshot
* **Content:** Statistics section (e.g., 400 Delegates, 30+ Schools, 5 Committees, 2 Days).
* **Technical Preference:** Animated counters.

### Section 4 — Committees
* **Display:** UNGA, UNCSW, AIPPM, UNEP, International Press
* **Iterative Releases:**
  * **Version 1:** Basic placeholders allowed.
  * **Version 2:** Full committee details added.

### Section 5 — Conference Timeline
* **Major Milestones to Track:**
  1. Brochure Release
  2. Applications Open
  3. Conference Day 1
  4. Conference Day 2

### Section 6 — Secretariat
* **Display:** Core Team (Secretary General, Director General, Deputy Secretary General, Deputy Director General, Chief of Staff) + remaining Secretariat members.
* **Version 1 Visuals:** Initial-based avatars (e.g., `JA`, `TS`, `IK`, `SM`).

### Section 7 — Resources
* **Stage A:** Coming Soon
* **Stage B:** Brochure
* **Stage C:** Brochure + Registration

### Section 8 — Final CTA
* **Context-dependent:** Follow Instagram / Download Brochure / Apply Now

### Section 9 — Footer
* **Content:** School Logo, Instagram, Contact Information, Version Number, Footer Credits.
* **Current Placeholder:** 
  > **v2.0**  
  > Built with ♥ by Jagrat Ahuja  
  > © 2026 All rights reserved.

---

## 📄 Dedicated Pages Specification

### 🏛️ Committees Page
* **Version 1:** Committee cards only.
* **Version 2:** Expanded data including *Agenda*, *Difficulty*, *Description*, and *Recommended Experience*.

### 👥 Secretariat Page
* **Display Structure:** Core Team ➡️ Departmental Heads ➡️ USGs
* **Profile Format:** Initial Avatar + Name + Position
* **Note:** Only SG, DG, DSG, and DDG may receive short biographies later.

### 📞 Contact Page
* **Current state:** Placeholder structure.
* **Future Content:** Official Email, Official Contact Number, Instagram, School Address.

---

## 📦 Assets Inventory

| Status | Items |
| :--- | :--- |
| **✅ Available** | School Logo, Committee List, Secretariat List, Conference Dates, Instagram Handle |
| **⏳ Pending** | Official Theme, Official Conference Name, Campus Photographs, Brochure, Contact Details, Committee Agendas |

---

## 🚀 Development Priority

```mermaid
graph TD
    P1[Priority 1: Homepage] --> P2[Priority 2: Committees Page]
    P2 --> P3[Priority 3: Secretariat Page]
    P3 --> P4[Priority 4: Contact Page]