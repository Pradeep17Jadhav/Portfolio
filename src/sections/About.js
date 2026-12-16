import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';
import { capabilities, quickFacts } from '../data/about';
import { DownloadIcon, ExternalLinkIcon, iconMap } from '../components/Icons';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about" aria-label="About me">
      <div className="container">
        <div className="about__grid">
          <div className="about__intro">
            <SectionHeading
              index="01"
              eyebrow="About me"
              title={
                <>
                  Engineer by trade, <em>problem&#8209;solver</em> by instinct.
                </>
              }
            />
            <Reveal className="about__resume" delay={0.1}>
              <a
                className="btn btn--primary"
                href={profile.resumeViewUrl}
                target="_blank"
                rel="noreferrer"
              >
                View résumé
                <ExternalLinkIcon size={16} />
              </a>
              <a
                className="btn btn--ghost"
                href={profile.resumeDownloadUrl}
                download={profile.resumeDownloadName}
              >
                Download PDF
                <DownloadIcon size={16} />
              </a>
            </Reveal>
          </div>

          <div className="about__body">
            {profile.summary.map((paragraph, index) => (
              <Reveal
                as="p"
                key={index}
                className="about__para"
                delay={0.06 + index * 0.08}
              >
                {paragraph}
              </Reveal>
            ))}

            <Reveal className="about__facts" delay={0.2}>
              {quickFacts.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <span className="about__fact-label">{fact.label}</span>
                  <span className="about__fact-value">{fact.value}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="about__capabilities">
          {capabilities.map((capability, index) => {
            const Icon = iconMap[capability.icon];
            return (
              <Reveal
                key={capability.id}
                className="cap-card card"
                delay={index * 0.07}
                y={30}
              >
                <div className="cap-card__top">
                  <span className="cap-card__icon">
                    <Icon size={20} />
                  </span>
                  <span className="cap-card__num">0{index + 1}</span>
                </div>
                <h3 className="cap-card__title">{capability.title}</h3>
                <p className="cap-card__text">{capability.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
