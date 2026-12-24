import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useInterval } from 'uireload';
import { Button } from 'uireload/components/button';
import { Chip } from 'uireload/components/chip';
import { Container } from 'uireload/components/container';
import { IconButton } from 'uireload/components/icon-button';
import { Link } from 'uireload/components/link';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import { heroStats, profile } from '../data/profile';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  iconMap,
} from './Icons';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];
const MotionChip = motion.create(Chip);
const MotionContainer = motion.create(Container);
const MotionText = motion.create(Text);
const badgeParts = { dot: 'status-dot' };

function RotatingRole({ roles }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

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

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  const lineReveal = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { y: '112%' },
          animate: { y: '0%' },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <Container className="hero__grid">
        <div className="hero__copy">
          <MotionChip className="hero__badge" classNames={badgeParts} dot {...fadeUp(0.05)}>
            {profile.roleBadge}
          </MotionChip>

          <Text variant="h1" className="hero__title">
            <span className="hero__line">
              <motion.span className="hero__first" {...lineReveal(0.1)}>
                {profile.firstName}
              </motion.span>
            </span>
            <span className="hero__line">
              <motion.span className="hero__last" {...lineReveal(0.2)}>
                {profile.lastName}
                <span className="hero__dot">.</span>
              </motion.span>
            </span>
          </Text>

          <MotionText className="hero__role-row" {...fadeUp(0.34)}>
            <span>I&rsquo;m a</span>
            <RotatingRole roles={profile.roles} />
          </MotionText>

          <MotionText className="hero__lede" {...fadeUp(0.42)}>
            {profile.heroLede}
          </MotionText>

          <motion.div className="hero__actions" {...fadeUp(0.5)}>
            <Button
              href="#projects"
              variant="solid"
              className="btn"
              endIcon={<ArrowDownIcon size="17px" className="btn__arrow-down" />}
            >
              Explore my work
            </Button>
            <Button
              className="btn"
              href={profile.resumeDownloadUrl}
              download={profile.resumeDownloadName}
              endIcon={<DownloadIcon size="17px" />}
            >
              Download résumé
            </Button>
          </motion.div>

          <motion.div className="hero__socials" {...fadeUp(0.58)}>
            <span className="hero__socials-label">Find me on</span>
            {profile.socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <IconButton
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon size="17px" />
                </IconButton>
              );
            })}
          </motion.div>
        </div>

        <motion.div className="hero__visual" {...(reduceMotion ? {} : fadeUp(0.36))}>
          <Tile className="code-card">
            <div className="code-card__bar">
              <span className="code-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="code-card__file">pradeep.config.js</span>
            </div>
            <pre className="code-card__body" aria-label="Quick profile summary">
              <code>
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">pradeep</span> = {'{'}
                {'\n'}  <span className="tok-key">role</span>:{' '}
                <span className="tok-str">'Software Engineer'</span>,
                {'\n'}  <span className="tok-key">company</span>:{' '}
                <span className="tok-str">'@ Reltio (SAP)'</span>,
                {'\n'}  <span className="tok-key">experience</span>:{' '}
                <span className="tok-str">'6y 5m'</span>,
                {'\n'}  <span className="tok-key">stack</span>: [
                <span className="tok-str">'React'</span>,{' '}
                <span className="tok-str">'Next.js'</span>,{' '}
                <span className="tok-str">'TypeScript'</span>],
                {'\n'}  <span className="tok-key">mindset</span>:{' '}
                <span className="tok-str">'ship · learn · repeat'</span>,
                {'\n'}
                {'}'};
              </code>
            </pre>
          </Tile>

          <div className="hero__stats">
            {heroStats.map((stat) => (
              <Tile className="stat-card" key={stat.label}>
                <span className="stat-card__value">{stat.value}</span>
                <span className="stat-card__label">{stat.label}</span>
              </Tile>
            ))}
          </div>

          <Link
            href="#contact"
            className="orbit-badge"
            aria-label="Let&rsquo;s build something — jump to contact"
          >
            <svg viewBox="0 0 120 120" className="orbit-badge__ring" aria-hidden="true">
              <defs>
                <path
                  id="orbit-path"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#orbit-path" startOffset="0">
                  LET&rsquo;S BUILD SOMETHING • SAY HELLO •
                </textPath>
              </text>
            </svg>
            <span className="orbit-badge__center" aria-hidden="true">
              <ArrowUpRightIcon size="21px" />
            </span>
          </Link>
        </motion.div>
      </Container>

      <MotionContainer className="hero__scroll-row" {...fadeUp(0.8)}>
        <Link href="#about" className="hero__scroll">
          <span className="hero__scroll-line" aria-hidden="true" />
          Scroll to explore
          <ArrowDownIcon size="14px" />
        </Link>
      </MotionContainer>
    </section>
  );
}
