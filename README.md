# SIPS MUN Website

A marketing website for SIPS MUN 2026 built with React and Vite.

---

## 🌐 Live Demo

Website: https://sipsmun.vercel.app/

---

## 💡 Problem / Idea

Create a modern, premium marketing site for SIPS MUN 2026 that presents conference information clearly, supports brochure distribution and registrations, and acts as a high-quality first impression for delegates and partner schools.

---

## ✨ Features

- Responsive hero with clear CTAs (Explore, Download Brochure, Apply)
- Animated conference snapshot counters (delegates, schools, committees, days)
- Committees overview and dedicated committees page with category chips
- Secretariat page with role-based emphasis for SG/DG and team grouping
- Contact page with Google Maps link, school address, and resource links

---

## ⚙️ How It Works

Example workflow:

1. Visitor lands on the hero and can follow a primary CTA
2. Snapshot and timeline present conference milestones and stats
3. Committees and Secretariat pages provide details and contact points
4. Resources and brochure links allow downloads or registrations
5. Content is static and served as a single-page React app built with Vite

---

## 🛠 Tech Stack

Frontend:
- React
- Vite
- JSX + CSS Modules

Backend (if applicable):
- None (static site)

Storage:
- Static assets in `public/`

Deployment:
- Vercel

---

## 📂 Project Structure

```
project-name
│
├ src
│ ├ components
│ ├ pages
│ ├ sections
│ └ main.jsx
│
├ public
│ └ assets
├ documentation
│ └ VERSION-1.md
├ package.json
└ README.md
```

---

## 🚀 Installation (Run Locally)

```
git clone https://github.com/jagratahuja/sipsmun
cd sipsmun

npm install

npm run dev
```

---

## 🧠 Skills Demonstrated

This project demonstrates:

- Single-page React app structure and routing
- Component-driven design with CSS Modules
- Static site deployment workflows (Vite → Vercel)
- Responsive layout and design system (color tokens, typography)

---

## 🔢 Version

Current Version: v1.0

Version Notes:

v1.0
- Initial implementation of the SIPS MUN 2026 marketing website built with React + Vite.
- Full site structure: Home, Committees, Secretariat, Contact, plus placeholder About and Privacy pages.
- Wired routes, components, pages, styles, and site data model (`src/data.js`).
- Palette experiment applied (root color variables swapped) with Resources section override to preserve original palette.
- Multiple successful production builds verified (`npm run build`).
- Pending content: final conference name/theme, brochure PDF, official contact email/phone, and full About page copy.

---

## 🔮 Future Improvements

- Add brochure download and registration flow
- Expand committee pages with agendas and recommended experience
- Replace placeholder About and Privacy Policy content with final copy
- Add analytics and form submission handling for registrations

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨/👩‍💻 Author

Jagrat Ahuja

GitHub: https://github.com/jagratahuja
Portfolio: https://jagratahuja.vercel.app

