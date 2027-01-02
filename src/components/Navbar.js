'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { useMediaQuery } from 'uireload';
import { Avatar } from 'uireload/components/avatar';
import { Button } from 'uireload/components/button';
import { Container } from 'uireload/components/container';
import { Dialog } from 'uireload/components/dialog';
import { IconButton } from 'uireload/components/icon-button';
import { Link } from 'uireload/components/link';
import { Navbar as UirNavbar } from 'uireload/components/navbar';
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
const navItems = navLinks.map(({ id, label }) => ({ id, label, href: `#${id}` }));
const navParts = {
  brand: 'navbar__brand',
  list: 'nav-links',
  item: 'nav-item',
  link: 'nav-link',
  actions: 'nav-actions',
};
const menuParts = { content: 'mobile-menu__content' };
const EASE = [0.22, 1, 0.36, 1];
const MotionContainer = motion.create(Container);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(sectionIds);
  const { scrollYProgress } = useScroll();
  const wide = useMediaQuery('(min-width: 1101px)');
  const closeRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* The menu button only exists on narrow screens, so the menu goes when the window grows. */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- or it would open again when narrowed
    if (wide) setOpen(false);
  }, [wide]);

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
        <UirNavbar
          className="navbar"
          classNames={navParts}
          label="Primary"
          items={navItems}
          current={activeId}
          brand={
            <Link href="#top" className="nav-brand" aria-label={`${profile.name} — back to top`}>
              <Avatar
                className="nav-brand__mark"
                variant="rounded"
                src={profile.avatar.src}
                alt=""
                initials={profile.initials}
              />
              <span className="nav-brand__name">{profile.name}</span>
            </Link>
          }
          actions={
            <>
              <IconButton
                className="icon-btn nav-theme"
                onClick={toggleTheme}
                aria-label={themeLabel}
                title={themeLabel}
              >
                {theme === 'dark' ? <SunIcon size="17px" /> : <MoonIcon size="17px" />}
              </IconButton>
              <Button
                href="#contact"
                variant="solid"
                size="sm"
                className="btn nav-cta"
                endIcon={<ArrowUpRightIcon size="16px" />}
              >
                Let&rsquo;s talk
              </Button>
              <IconButton
                className="icon-btn nav-burger"
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen(true)}
              >
                <MenuIcon size="20px" />
              </IconButton>
            </>
          }
        />
      </header>

      <Dialog
        id="mobile-menu"
        className="mobile-menu"
        classNames={menuParts}
        label="Site menu"
        fullScreen
        backdrop="clear"
        open={open}
        onOpenChange={setOpen}
        initialFocus={closeRef}
      >
        <Container className="mobile-menu__bar">
          <Link href="#top" className="nav-brand" onClick={closeMenu}>
            <Avatar
              className="nav-brand__mark"
              variant="rounded"
              src={profile.avatar.src}
              alt=""
              initials={profile.initials}
            />
            <span className="nav-brand__name">{profile.name}</span>
          </Link>
          <div className="nav-actions">
            <IconButton className="icon-btn" onClick={toggleTheme} aria-label={themeLabel}>
              {theme === 'dark' ? <SunIcon size="17px" /> : <MoonIcon size="17px" />}
            </IconButton>
            <IconButton
              ref={closeRef}
              className="icon-btn"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <CloseIcon size="20px" />
            </IconButton>
          </div>
        </Container>

        <MotionContainer
          as="ul"
          className="mobile-menu__links"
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
              <Link
                href={`#${link.id}`}
                onClick={closeMenu}
                className={activeId === link.id ? 'is-active' : ''}
              >
                <span className="mobile-menu__idx">0{index + 1}</span>
                <span>{link.label}</span>
                <ArrowUpRightIcon size="22px" />
              </Link>
            </motion.li>
          ))}
        </MotionContainer>

        <MotionContainer
          className="mobile-menu__footer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5, ease: EASE }}
        >
          <Button
            href="#contact"
            variant="solid"
            tone="primary"
            fullWidth
            className="btn mobile-menu__cta"
            onClick={closeMenu}
            endIcon={<ArrowUpRightIcon size="18px" />}
          >
            Start a conversation
          </Button>
          <Link className="mobile-menu__mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </Link>
          <div className="mobile-menu__socials">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <IconButton
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="icon-btn"
                >
                  <Icon size="17px" />
                </IconButton>
              );
            })}
          </div>
        </MotionContainer>
      </Dialog>
    </>
  );
}
