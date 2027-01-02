This project uses the `uireload` component library (0.9.0).
Before writing UI, read
`node_modules/uireload/dist/docs/llms.txt`.
It lists every component and when to use it, and links
to a page with props, defaults and an example for each.
Prefer it over what you remember.

# How the site is built

Next.js (App Router), rendered to static HTML at build time, so that search engines and AI assistants get
all the text without running JavaScript.

- A component is a server component unless it needs state, effects or Framer Motion: then it starts with
  `'use client'`. Components and icons of uireload work in both. The bare `uireload` entry (hooks, config
  provider) works in client components only.
- `src/pages` must not exist: Next.js would read it as routes.
- Pictures go through `next/image`, with `sizes`.
- For reduced motion use `usePrefersReducedMotion` from `uireload`, not Framer's `useReducedMotion`: that one
  breaks hydration, and the text stays hidden.

## Search engines and AI assistants

| What | Where |
| --- | --- |
| Address, title, description, facts | `src/config/site.js` |
| Meta tags, fonts, theme script, analytics | `src/app/layout.js` |
| Structured data (schema.org) | `src/lib/structuredData.js` |
| `/llms.txt`, the profile as Markdown | `src/lib/llmsText.js` |
| `robots.txt`, sitemap, manifest, link preview | `robots.js`, `sitemap.js`, `manifest.js`, `opengraph-image.js` in `src/app` |

- The only address is `https://www.pradeepjadhav.com`. The old `.in` domain is gone: never link to it.
- Structured data and `llms.txt` are made from `src/data`, and may only say what the page says. When the job
  changes, update `src/config/site.js` too.
- Keep text in the HTML: no `unmountOnExit` on the experience panels, no content that only loads on a click.
- One `h1`, then `h2` for a section, `h3` for an item, `h4` for a role. Change the rank with `as`, the look stays.

# How uireload is set up here

The site has its own look. uireload supplies the components, hooks and icons;
the tokens and class names of this project decide how they look.

| What | Where |
| --- | --- |
| Palette, fonts, radii, shadows of the site | `src/styles/tokens.css` |
| uireload tokens (`--uir-*`), set from that palette | `src/styles/uireload.css` |
| Order of the cascade layers | `src/styles/layers.css` |
| Default props for uireload components | `src/config/uireload.js` |
| Icons, all from `uireload/icons` | `src/components/Icons.js` |
| Light and dark, over uireload's `useColorScheme` | `src/hooks/useTheme.js` |

## Rules

- Use a uireload component, hook or icon before writing your own.
- **Never use or add MUI**: no `@mui/*` package (icons and MUI X included), no `@emotion/*`. `uireload` is the
  only component and icon library. When it lacks something: check `node_modules/uireload/dist/docs/llms.txt`
  first, then build it in `src/components` with uireload's tokens (`--uir-*`), and report the gap so that it can be
  added to uireload.
- Import from the component's own entry: `uireload/components/button`, `uireload/icons/Check`.
  Hooks and the config provider come from `uireload`.
- Change a colour in `tokens.css`. Change what a uireload token points to in `uireload.css`.
  Do not write colours into components.
- Style a component through its `className` and `classNames`. Only `uireload.css` may select a `.uir-*` class.
- Style component states by their attributes: `[data-variant]`, `[data-tone]`, `[data-selected]`,
  `[data-current]`.
- uireload's styles are in cascade layers, and the site's classes are in none, so one plain class
  wins without `!important`. New element resets go in `@layer reset` in `base.css`: outside it they
  would undo the look of the components.
- In `src/app/layout.js` keep the order: `layers.css`, `uireload/styles.css`, `tokens.css`,
  `uireload.css`, `base.css`.
- Icon `size` is a CSS length: `size="17px"`.
- To animate a component on scroll, pass it to `Reveal`: `<Reveal as={Tile}>`. Framer Motion takes
  the `layout` prop for itself, so wrap a component that has its own `layout` (`KeyValueList`)
  in a `Reveal` instead.
- `Tile` has no padding here, and its body is `display: contents`: the card lays out its children.

## What stays custom

These have no uireload counterpart that looks the same, so leave them as they are: the scroll reveals
and the certificate grid (Framer Motion), `useScrollSpy`, the scroll progress bar, the marquee, the
project artwork, the orbit badge, and the head of an experience entry.

## Configuration that uireload needs

- `browserslist` in `package.json` lists only browsers that uireload supports. With older ones in the list, the
  build may rewrite `@layer`, and uireload's styles start to win over the site's.

## Deployment

Vercel builds and publishes every push to `master`. `vercel.json` sets the framework, because the project was
created there as a Create React App.

## Before you finish

Run `npm test`, `npm run lint` and `npm run build`, and look at the page in light and dark, on desktop and
at 390px wide.
