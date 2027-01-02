# Pradeep Jadhav — Portfolio

A modern, responsive personal + professional portfolio built with Next.js (React), Framer Motion and the [uireload](https://www.npmjs.com/package/uireload) component library, themed with the site's own CSS design tokens.

## Highlights

- **Dual theme** — warm-paper light and obsidian dark, persisted in `localStorage` (`pj-theme`) with a pre-paint script in `src/app/layout.js` to avoid flashes, and `prefers-color-scheme` fallback.
- **New information architecture** — Hero → Marquee → About → Experience timeline → Skills → Projects → Certificates → Life (off-the-clock) → Contact → Footer, with scroll progress bar, scrollspy nav and a full-screen mobile menu.
- **Built to be found** — static HTML with all the text, structured data, sitemap, link preview image and `/llms.txt` for AI assistants.
- **Content lives in data modules** — edit copy, links, projects, skills and certificates under `src/data/` without touching components.
- **Motion with care** — scroll reveals, rotating hero role, animated certificate filtering; all gated by `prefers-reduced-motion`.
- **Accessible** — skip link, semantic landmarks, ARIA labels, visible focus styles, keyboard-friendly accordion/filters/menu.

## Project structure

```
public/               photo and app icons, resume
src/
  app/                layout (meta, fonts, theme script, GA), page, 404, robots, sitemap, manifest, link preview, llms.txt
  components/         Navbar, Hero, Marquee, Footer, Reveal, SectionHeading, Icons
  config/             site.js (address, title, description), uireload.js (default props for uireload components)
  sections/           About, Experience, Recommendations, Skills, Projects, Certificates, Life, Contact
  data/               profile, about, experience, recommendations, skills, projects, certificates, personal
  lib/                structured data and llms.txt, made from data/
  hooks/              useTheme, useScrollSpy
  styles/             tokens.css (palette, type, radii), base.css (resets, utilities), uireload.css (library theme), layers.css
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
| Title, description and address for search engines | `src/config/site.js` |
| Theme colours, fonts, radii, shadows | `src/styles/tokens.css` |
| uireload theme tokens and default props | `src/styles/uireload.css`, `src/config/uireload.js` |

## Scripts

```bash
npm run dev               # dev server at http://localhost:3000
npm test                  # run tests
npm run lint              # ESLint
npm run build             # production build into .next/
npm start                 # serve the production build
```

## Deployment

Vercel builds and publishes every push to `master`.

## Notes

- Node 20.9+ required (built and tested on Node 22).
- uireload needs Chrome or Edge 111, Firefox 121 or Safari 16.4 and later. How it is set up is in `AGENTS.md`.
- Resume PDF lives at `public/resume/Pradeep_Jadhav_Resume.pdf`; images under `src/resources/images/` and `public/images/`.
