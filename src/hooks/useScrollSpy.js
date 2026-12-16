import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view to highlight the active nav link.
 */
export default function useScrollSpy(ids, offsetRatio = 0.32) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const marker = window.scrollY + window.innerHeight * offsetRatio;
      let current = '';

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      });

      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 8 && ids.length) {
        current = ids[ids.length - 1];
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, offsetRatio]);

  return activeId;
}
