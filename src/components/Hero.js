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
import RotatingRole from './RotatingRole';
import './Hero.css';

const badgeParts = { dot: 'status-dot' };

/** When an element of the hero comes in, in seconds. The animation itself is in `Hero.css`. */
const enterAt = (delay) => ({ '--enter-delay': `${delay}s` });

export default function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <Container className="hero__grid">
        <div className="hero__copy">
          <Chip className="hero__badge hero-fade" classNames={badgeParts} dot style={enterAt(0.05)}>
            {profile.roleBadge}
          </Chip>

          <Text variant="h1" className="hero__title">
            <span className="hero__line">
              <span className="hero__first hero-rise" style={enterAt(0.1)}>
                {profile.firstName}
              </span>
            </span>{' '}
            <span className="hero__line">
              <span className="hero__last hero-rise" style={enterAt(0.2)}>
                {profile.lastName}
                <span className="hero__dot">.</span>
              </span>
            </span>
          </Text>

          <Text className="hero__role-row hero-fade" style={enterAt(0.34)}>
            <span>I&rsquo;m a</span>
            <RotatingRole roles={profile.roles} />
          </Text>

          <Text className="hero__lede hero-fade" style={enterAt(0.42)}>
            {profile.heroLede}
          </Text>

          <div className="hero__actions hero-fade" style={enterAt(0.5)}>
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
          </div>

          <div className="hero__socials hero-fade" style={enterAt(0.58)}>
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
          </div>
        </div>

        <div className="hero__visual hero-fade" style={enterAt(0.36)}>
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
        </div>
      </Container>

      <Container className="hero__scroll-row hero-fade" style={enterAt(0.8)}>
        <Link href="#about" className="hero__scroll">
          <span className="hero__scroll-line" aria-hidden="true" />
          Scroll to explore
          <ArrowDownIcon size="14px" />
        </Link>
      </Container>
    </section>
  );
}
