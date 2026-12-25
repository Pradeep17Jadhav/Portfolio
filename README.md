# Pradeep Jadhav — Portfolio

A modern, responsive personal + professional portfolio built with React (Create React App), Framer Motion and the [uireload](https://www.npmjs.com/package/uireload) component library, themed with the site's own CSS design tokens.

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
  config/             uireload.js (default props for uireload components)
  sections/           About, Experience, Recommendations, Skills, Projects, Certificates, Life, Contact
  data/               profile, about, experience, recommendations, skills, projects, certificates, personal
  hooks/              useTheme, useScrollSpy
  styles/             tokens.css (palette, type, radii), base.css (resets, utilities), uireload.css (library theme), layers.css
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
| uireload theme tokens and default props | `src/styles/uireload.css`, `src/config/uireload.js` |

## Scripts

```bash
npm start                 # dev server at http://localhost:3000
npm test                  # run tests (CI=true for single pass)
npm run build             # production build into build/
```

## Deployment

Vercel builds and publishes every push to `master`. `vercel.json` sets the build command to `CI=false npm run build`:
Create React App turns warnings into errors on a build server, and uireload 0.9.0's CSS gives one harmless warning.
The `deploy` script (`gh-pages`) is from the time the site was on GitHub Pages and is no longer used.

## Notes

- Node 18+ recommended (built and tested on Node 22).
- uireload needs Chrome or Edge 111, Firefox 121 or Safari 16.4 and later. How it is set up is in `AGENTS.md`.
- Resume PDF lives at `src/resources/resume/Resume_Pradeep.pdf`; images under `src/resources/images/` and `public/assets/`.
