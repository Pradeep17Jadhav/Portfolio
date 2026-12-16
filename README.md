# Pradeep Jadhav — Portfolio

A modern, responsive personal + professional portfolio built with React (Create React App), Framer Motion and hand-rolled CSS design tokens. Zero UI libraries, no CDN CSS frameworks.

## Highlights

- **Dual theme** — warm-paper light and obsidian dark, persisted in `localStorage` (`pj-theme`) with a pre-paint script in `public/index.html` to avoid flashes, and `prefers-color-scheme` fallback.
- **New information architecture** — Hero → Marquee → About → Experience timeline → Skills → Projects → Certificates → Life (off-the-clock) → Contact → Footer, with scroll progress bar, scrollspy nav and a full-screen mobile menu.
- **Content lives in data modules** — edit copy, links, projects, skills and certificates under `src/data/` without touching components.
- **Motion with care** — scroll reveals, rotating hero role, animated certificate filtering; all gated by `prefers-reduced-motion`.
- **Accessible** — skip link, semantic landmarks, ARIA labels, visible focus styles, keyboard-friendly accordion/filters/menu.

## Project structure

```
public/               index.html (meta, OG, fonts, theme script, GA), assets, resume
src/
  components/         Navbar, Hero, Marquee, Footer, Reveal, SectionHeading, Icons
  sections/           About, Experience, Recommendations, Skills, Projects, Certificates, Life, Contact
  data/               profile, about, experience, recommendations, skills, projects, certificates, personal
  hooks/              useTheme, useScrollSpy
  styles/             tokens.css, base.css (palette, type, spacing, utilities)
  pages/Homepage.js   composition order
```

## Editing content

| What | File |
| --- | --- |
| Name, email, resumes, socials, stats, marquee | `src/data/profile.js` |
| About paragraphs, facts, capability cards | `src/data/about.js` |
| Jobs and bullet points | `src/data/experience.js` |
| Colleague recommendations | `src/data/recommendations.js` |
| Skill groups, logos and chips | `src/data/skills.js` |
| Projects (incl. featured card + image) | `src/data/projects.js` |
| Certificates (auto-grouped by issuer filter) | `src/data/certificates.js` |
| Life / off-the-clock copy, photos, social links | `src/data/personal.js` |
| Theme colours, fonts, radii, shadows | `src/styles/tokens.css` |

## Scripts

```bash
npm start                 # dev server at http://localhost:3000
npm test                  # run tests (CI=true for single pass)
npm run build             # production build into build/
```

## Notes

- Node 18+ recommended (built and tested on Node 22).
- Resume PDF lives at `src/resources/resume/Resume_Pradeep.pdf`; images under `src/resources/images/` and `public/assets/`.
