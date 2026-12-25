This project uses the `uireload` component library (0.9.0).
Before writing UI, read
`node_modules/uireload/dist/docs/llms.txt`.
It lists every component and when to use it, and links
to a page with props, defaults and an example for each.
Prefer it over what you remember.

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
- In `src/index.js` keep the order: `layers.css`, `uireload/styles.css`, `tokens.css`,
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

- `browserslist` in `package.json` lists only browsers with cascade layers. With older ones in the
  list, Create React App rewrites `@layer` in the production build, and uireload's styles start to
  win over the site's.
- `jest.moduleNameMapper` is there because Jest 27 does not read the `exports` of a package.
- `vercel.json` builds with `CI=false`: the CSS minifier warns about a nested `calc()` in uireload's sparkline,
  and with `CI` on, Create React App stops at any warning. The CSS itself is fine. Remove the file once a newer uireload release builds
  without the warning: check with `CI=true npm run build`.

## Deployment

Vercel builds and publishes every push to `master`. The `deploy` script (`gh-pages`) and `public/CNAME` are left
from GitHub Pages: do not use them.

## Before you finish

Run `CI=true npm test` and `npm run build`, and look at the page in light and dark, on desktop and
at 390px wide.
