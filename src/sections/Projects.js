import { Button } from 'uireload/components/button';
import { Chip } from 'uireload/components/chip';
import { Container } from 'uireload/components/container';
import { Link } from 'uireload/components/link';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { featuredProject, projects } from '../data/projects';
import { profile } from '../data/profile';
import { ArrowUpRightIcon, GithubIcon, SparkleIcon } from '../components/Icons';
import './Projects.css';

const badgeParts = { icon: 'project-featured__badge-icon' };

function ProjectArt({ variant }) {
  if (variant === 'ping') {
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ping-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff7d3f" />
            <stop offset="1" stopColor="#ffb347" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#ping-bg)" />
        <circle cx="332" cy="38" r="76" fill="rgba(255,255,255,0.14)" />
        <circle cx="36" cy="236" r="92" fill="rgba(20,15,10,0.1)" />

        <g>
          <rect x="46" y="56" width="164" height="42" rx="14" fill="#1a120d" />
          <circle cx="70" cy="77" r="4.5" fill="#ff8a4c" />
          <rect x="84" y="72" width="98" height="9" rx="4.5" fill="rgba(244,241,233,0.86)" />
        </g>

        <g>
          <rect x="190" y="116" width="164" height="42" rx="14" fill="#fff7ec" />
          <circle cx="214" cy="137" r="4.5" fill="#ff5a26" />
          <rect x="228" y="132" width="96" height="9" rx="4.5" fill="rgba(26,18,13,0.72)" />
        </g>

        <g>
          <rect x="64" y="174" width="78" height="34" rx="13" fill="rgba(20,15,10,0.88)" />
          <circle cx="88" cy="191" r="4" fill="#ffd9c2" />
          <circle cx="103" cy="191" r="4" fill="#ffd9c2" />
          <circle cx="118" cy="191" r="4" fill="#ffd9c2" />
        </g>
      </svg>
    );
  }

  if (variant === 'typing') {
    const keys = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="typing-glow" cx="0.5" cy="0.25" r="0.75">
            <stop offset="0" stopColor="#ff5a26" stopOpacity="0.32" />
            <stop offset="1" stopColor="#ff5a26" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="250" fill="#151412" />
        <rect width="400" height="250" fill="url(#typing-glow)" />

        <text
          x="42"
          y="46"
          fill="rgba(244,241,233,0.5)"
          fontSize="10"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2.4"
        >
          TYPING SPEED
        </text>

        <text
          x="40"
          y="126"
          fill="#f4f1e9"
          fontSize="72"
          fontWeight="600"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="-4"
        >
          92
          <tspan fill="#ff5a26" fontSize="24" fontWeight="500" letterSpacing="0">
            {' '}
            wpm
          </tspan>
        </text>

        <rect x="298" y="80" width="4" height="44" rx="2" fill="#ff5a26" />

        {keys.map((i) => (
          <rect
            key={i}
            x={38 + i * 36}
            y={176 + (i % 2 === 0 ? 0 : 4)}
            width="28"
            height="26"
            rx="7"
            fill={i === 4 ? '#ff5a26' : 'rgba(244,241,233,0.06)'}
            stroke={i === 4 ? 'none' : 'rgba(244,241,233,0.16)'}
            strokeWidth="1"
          />
        ))}
        {keys.map((i) => (
          <rect
            key={`b-${i}`}
            x={56 + i * 36}
            y="214"
            width="28"
            height="26"
            rx="7"
            fill="rgba(244,241,233,0.05)"
            stroke="rgba(244,241,233,0.13)"
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  }

  if (variant === 'chart') {
    const candles = [
      { x: 44, y: 158, h: 26, up: true },
      { x: 68, y: 140, h: 24, up: true },
      { x: 92, y: 128, h: 28, up: false },
      { x: 116, y: 136, h: 22, up: true },
      { x: 140, y: 112, h: 32, up: true },
      { x: 164, y: 104, h: 26, up: false },
      { x: 188, y: 118, h: 30, up: true },
      { x: 212, y: 94, h: 34, up: true },
      { x: 236, y: 86, h: 24, up: false },
      { x: 260, y: 100, h: 28, up: true },
      { x: 284, y: 74, h: 36, up: true },
      { x: 308, y: 66, h: 22, up: false },
    ];
    const volumes = [10, 14, 9, 12, 18, 11, 16, 20, 12, 15, 22, 13];
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="chart-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#10141c" />
            <stop offset="1" stopColor="#171d28" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#chart-bg)" />

        {[80, 120, 160, 200].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="rgba(244,241,233,0.06)"
            strokeWidth="1"
          />
        ))}
        <line
          x1="236"
          y1="0"
          x2="236"
          y2="250"
          stroke="rgba(244,241,233,0.14)"
          strokeDasharray="3 5"
        />

        {candles.map((c, i) => {
          const color = c.up ? '#2fbf8f' : '#ff5a4d';
          return (
            <g key={i}>
              <line
                x1={c.x + 7}
                y1={c.y - 10}
                x2={c.x + 7}
                y2={c.y + c.h + 10}
                stroke={color}
                strokeWidth="1.6"
              />
              <rect x={c.x} y={c.y} width="14" height={c.h} rx="2.5" fill={color} />
              <rect
                x={c.x}
                y={224 - volumes[i]}
                width="14"
                height={volumes[i]}
                rx="2"
                fill={color}
                opacity="0.42"
              />
            </g>
          );
        })}

        <path
          d="M40 176 L322 54"
          fill="none"
          stroke="#ff8a4c"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        <rect x="340" y="60" width="46" height="20" rx="5" fill="#ff5a26" />
        <text
          x="363"
          y="73.5"
          textAnchor="middle"
          fill="#1a0b05"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="'JetBrains Mono', monospace"
        >
          1.0842
        </text>
        <text
          x="48"
          y="42"
          fill="rgba(244,241,233,0.62)"
          fontSize="10"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2.2"
        >
          EURUSD · 15m
        </text>
      </svg>
    );
  }

  if (variant === 'money') {
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="money-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0b2b24" />
            <stop offset="1" stopColor="#17624b" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#money-bg)" />
        <circle cx="338" cy="30" r="86" fill="rgba(255,255,255,0.06)" />
        <circle cx="26" cy="238" r="84" fill="rgba(255,255,255,0.05)" />

        {[18, 28, 24, 40, 48, 62].map((h, i) => (
          <rect
            key={i}
            x={262 + i * 20}
            y={230 - h}
            width="11"
            height={h}
            rx="4"
            fill={i === 5 ? '#ffb347' : 'rgba(255,255,255,0.22)'}
          />
        ))}

        <rect
          x="34"
          y="54"
          width="214"
          height="142"
          rx="18"
          fill="#f7f4ec"
          stroke="rgba(19,18,16,0.08)"
        />
        <text
          x="54"
          y="86"
          fill="#8b8579"
          fontSize="9"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="2"
        >
          TOTAL BALANCE
        </text>
        <text
          x="53"
          y="128"
          fill="#131210"
          fontSize="34"
          fontWeight="600"
          fontFamily="'Geist', sans-serif"
          letterSpacing="-1.5"
        >
          ₹1,40,901
        </text>
        <rect x="54" y="148" width="86" height="22" rx="11" fill="rgba(31,168,85,0.14)" />
        <text
          x="97"
          y="162.5"
          textAnchor="middle"
          fill="#12805c"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="'JetBrains Mono', monospace"
        >
          +12.4% ↑
        </text>
        <rect x="152" y="148" width="76" height="22" rx="11" fill="rgba(19,18,16,0.06)" />
        <text
          x="190"
          y="162.5"
          textAnchor="middle"
          fill="#5d584f"
          fontSize="9"
          fontFamily="'JetBrains Mono', monospace"
        >
          SIP · EMI
        </text>

        <circle cx="322" cy="128" r="36" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="11" />
        <circle
          cx="322"
          cy="128"
          r="36"
          fill="none"
          stroke="#ffb347"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray="120 227"
          transform="rotate(-90 322 128)"
        />
        <text
          x="322"
          y="132"
          textAnchor="middle"
          fill="#f4f1e9"
          fontSize="15"
          fontWeight="600"
          fontFamily="'JetBrains Mono', monospace"
        >
          53%
        </text>
        <text
          x="322"
          y="188"
          textAnchor="middle"
          fill="rgba(244,241,233,0.6)"
          fontSize="8.5"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="1.6"
        >
          GOALS
        </text>
      </svg>
    );
  }

  if (variant === 'gloomp') {
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="250" fill="#f4e9d8" />
        <circle cx="356" cy="18" r="82" fill="#ffd9c2" opacity="0.55" />
        <circle cx="20" cy="244" r="74" fill="rgba(19,18,16,0.05)" />

        <rect
          x="32"
          y="24"
          width="336"
          height="196"
          rx="16"
          fill="#fffaf3"
          stroke="rgba(19,18,16,0.1)"
        />
        <circle cx="52" cy="42" r="3.4" fill="#ff5f57" />
        <circle cx="64" cy="42" r="3.4" fill="#febc2e" />
        <circle cx="76" cy="42" r="3.4" fill="#28c840" />
        <line x1="32" y1="56" x2="368" y2="56" stroke="rgba(19,18,16,0.08)" />

        <rect x="54" y="76" width="132" height="8" rx="4" fill="rgba(19,18,16,0.16)" />
        <rect x="54" y="98" width="196" height="8" rx="4" fill="rgba(19,18,16,0.12)" />
        <rect x="54" y="120" width="104" height="8" rx="4" fill="rgba(19,18,16,0.12)" />

        <rect x="50" y="93" width="128" height="18" rx="4" fill="#ffd447" opacity="0.7" />

        <rect
          x="238"
          y="76"
          width="96"
          height="56"
          rx="10"
          fill="rgba(255,90,38,0.08)"
          stroke="#ff5a26"
          strokeWidth="2.6"
          strokeDasharray="7 5"
        />

        <path
          d="M62 182 C 92 142, 122 190, 152 158 S 198 142, 226 168"
          fill="none"
          stroke="#ff5a26"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M248 168 L312 132"
          fill="none"
          stroke="#2f6fed"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M296 128 L314 131 L308 149"
          fill="none"
          stroke="#2f6fed"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle cx="342" cy="78" r="5" fill="#ff4d1c" />
        <circle cx="342" cy="78" r="11" fill="none" stroke="#ff4d1c" strokeWidth="1.6" opacity="0.45" />

        <rect x="118" y="198" width="164" height="36" rx="18" fill="#17150f" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle
            key={i}
            cx={143 + i * 19}
            cy="216"
            r={i === 0 ? 5.5 : 4}
            fill={i === 0 ? '#ff7a4d' : 'rgba(244,241,233,0.62)'}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="travel-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10324b" />
          <stop offset="1" stopColor="#39b3ad" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#travel-sky)" />
      <circle cx="300" cy="72" r="36" fill="#ffe0a3" />
      <circle cx="300" cy="72" r="54" fill="rgba(255,224,163,0.16)" />

      <path
        d="M0 190 L68 116 L136 182 L210 98 L286 184 L348 132 L400 178 V250 H0 Z"
        fill="#0f5c66"
        opacity="0.9"
      />
      <path
        d="M0 216 L88 162 L178 216 L262 166 L400 220 V250 H0 Z"
        fill="#083b45"
      />

      <path
        d="M52 196 C 120 74, 226 70, 318 132"
        fill="none"
        stroke="#ffe0a3"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="2 9"
      />
      <circle cx="52" cy="196" r="6" fill="#ffe0a3" />
      <g transform="translate(318 132) rotate(32)">
        <path d="M0 -9 L16 0 L0 9 L3 0 Z" fill="#ff5a26" />
      </g>
    </svg>
  );
}

export default function Projects() {
  const githubUrl =
    profile.socials.find((social) => social.id === 'github')?.url ||
    'https://github.com/Pradeep17Jadhav/';

  return (
    <section id="projects" className="section projects" aria-label="Projects">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Projects"
          title={
            <>
              Selected <em>side quests</em>.
            </>
          }
          sub="Experiments, products and weekend builds — the places where I try new ideas, break things and learn in public."
          aside={
            <Button
              className="btn"
              size="sm"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              startIcon={<GithubIcon size="16px" />}
            >
              More on GitHub
            </Button>
          }
        />

        <Reveal as={Tile} className="project-featured card" y={30}>
          <a
            className="project-featured__media"
            href={featuredProject.links[0].href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${featuredProject.title} — ${featuredProject.links[0].label}`}
          >
            <img
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              loading="lazy"
            />
            <Chip
              className="project-featured__badge"
              classNames={badgeParts}
              icon={<SparkleIcon size="11px" />}
            >
              {featuredProject.type}
            </Chip>
          </a>

          <div className="project-featured__body">
            <div className="project-meta">
              <span className="project-index">{featuredProject.index}</span>
              <span className="project-tagline">{featuredProject.tagline}</span>
            </div>
            <Text variant="h3" className="project-featured__title">
              {featuredProject.title}
            </Text>
            <Text className="project-featured__desc">{featuredProject.desc}</Text>
            <div className="project-tags">
              {featuredProject.tags.map((tag) => (
                <Chip className="chip" key={tag}>
                  {tag}
                </Chip>
              ))}
            </div>
            <div className="project-featured__links">
              {featuredProject.links.map((link) => (
                <Link
                  key={link.href}
                  className="project-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                  <ArrowUpRightIcon size="16px" />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <Reveal
              as={Tile}
              key={project.id}
              className="project-card card"
              delay={index * 0.07}
              y={30}
            >
              <div className="project-card__art">
                <ProjectArt variant={project.art} />
              </div>

              <div className="project-card__body">
                <div className="project-meta">
                  <span className="project-index">{project.index}</span>
                  <span className="project-tagline">{project.tagline}</span>
                </div>
                <Text variant="h3" className="project-card__title">
                  {project.title}
                </Text>
                <Text className="project-card__desc">{project.desc}</Text>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <Chip className="chip" key={tag}>
                      {tag}
                    </Chip>
                  ))}
                </div>
                {project.links ? (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <Link
                        key={link.href}
                        className="project-link"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} — ${link.label}`}
                      >
                        {link.label}
                        <ArrowUpRightIcon size="16px" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    className="project-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} — ${project.linkLabel || 'View on GitHub'}`}
                  >
                    {project.linkLabel || 'View on GitHub'}
                    <ArrowUpRightIcon size="16px" />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
