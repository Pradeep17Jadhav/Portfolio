'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useInterval, usePrefersReducedMotion } from 'uireload';

const EASE = [0.22, 1, 0.36, 1];

export default function RotatingRole({ roles }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = usePrefersReducedMotion();

  useInterval(
    () => setIndex((prev) => (prev + 1) % roles.length),
    reduceMotion || roles.length < 2 ? null : 2800
  );

  if (reduceMotion) {
    return <span className="hero-role__static">{roles[0]}</span>;
  }

  return (
    <span className="hero-role__viewport">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[index]}
          className="hero-role__word"
          initial={{ y: '115%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-115%', opacity: 0 }}
          transition={{ duration: 0.42, ease: EASE }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
