'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from 'uireload';

const EASE = [0.22, 1, 0.36, 1];

/* `motion.create` must return the same component on every render, or React would remount it. */
const motionComponents = new Map();

function toMotion(as) {
  if (typeof as === 'string') return motion[as];
  if (!motionComponents.has(as)) motionComponents.set(as, motion.create(as));
  return motionComponents.get(as);
}

/**
 * Scroll-triggered reveal. Animates once when the element enters the viewport
 * and falls back to static content when the user prefers reduced motion.
 * `as` is a tag name or a component that forwards its ref, such as uireload's `Tile`.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
  as = 'div',
  once = true,
  ...rest
}) {
  /* Not Framer's hook: that one differs from the server's HTML on the first render, and the text
     would stay hidden for people who prefer reduced motion. */
  const reduceMotion = usePrefersReducedMotion();
  const MotionTag = toMotion(as);

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    /* eslint-disable-next-line react-hooks/static-components -- `toMotion` keeps one per component */
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
