/**
 * Default props for uireload components, so that call sites only say what differs.
 * Colours, type, radii and sizes are tokens in `src/styles/uireload.css`.
 */
export const uireloadDefaults = {
  Avatar: { classNames: { initials: 'avatar-initials' } },
  Button: { shape: 'pill', classNames: { label: 'btn__label' } },
  IconButton: { shape: 'pill', variant: 'outline' },
  Link: { tone: 'neutral', underline: 'none' },
  /* The cards lay out their own children, so the body adds no box of its own. */
  Tile: { padding: 'none', classNames: { body: 'tile-contents' } },
};
