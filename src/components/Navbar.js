import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { navLinks, profile } from '../data/profile';
import useTheme from '../hooks/useTheme';
import useScrollSpy from '../hooks/useScrollSpy';
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  iconMap,
} from './Icons';
import './Navbar.css';

const sectionIds = navLinks.map((link) => link.id);
const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(sectionIds);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const themeLabel = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <header className={`nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="navbar" aria-label="Primary">
          <a href="#top" className="nav-brand" aria-label={`${profile.name} — back to top`}>
            <span className="nav-brand__mark">{profile.initials}</span>
            <span className="nav-brand__name">{profile.name}</span>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn nav-theme"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
            </button>
            <a href="#contact" className="btn btn--primary btn--sm nav-cta">
              Let&rsquo;s talk
              <ArrowUpRightIcon size={16} />
            </a>
            <button
              type="button"
              className="icon-btn nav-burger"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mobile-menu__bar container">
              <a href="#top" className="nav-brand" onClick={closeMenu}>
                <span className="nav-brand__mark">{profile.initials}</span>
                <span className="nav-brand__name">{profile.name}</span>
              </a>
              <div className="nav-actions">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={toggleTheme}
                  aria-label={themeLabel}
                >
                  {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close menu"
                  onClick={closeMenu}
                  autoFocus
                >
                  <CloseIcon size={20} />
                </button>
              </div>
            </div>

            <motion.ul
              className="mobile-menu__links container"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: 0.05 } } }}
            >
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className={activeId === link.id ? 'is-active' : ''}
                  >
                    <span className="mobile-menu__idx">0{index + 1}</span>
                    <span>{link.label}</span>
                    <ArrowUpRightIcon size={22} />
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="mobile-menu__footer container"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5, ease: EASE }}
            >
              <a href="#contact" onClick={closeMenu} className="btn btn--accent mobile-menu__cta">
                Start a conversation
                <ArrowUpRightIcon size={18} />
              </a>
              <a className="mobile-menu__mail" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className="mobile-menu__socials">
                {profile.socials.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="icon-btn"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
