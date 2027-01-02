import Image from 'next/image';
import { Avatar } from 'uireload/components/avatar';
import { Button } from 'uireload/components/button';
import { Container } from 'uireload/components/container';
import { KeyValueList } from 'uireload/components/key-value-list';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';
import { capabilities, quickFacts } from '../data/about';
import { DownloadIcon, ExternalLinkIcon, iconMap } from '../components/Icons';
import './About.css';

const factParts = {
  item: 'about__fact',
  label: 'about__fact-label',
  value: 'about__fact-value',
};

export default function About() {
  return (
    <section id="about" className="section about" aria-label="About me">
      <Container>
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
            <Reveal as={Tile} className="about__portrait card" delay={0.06} y={24}>
              <Image
                src={profile.photo}
                alt={`${profile.name} at Key Monastery in Spiti Valley`}
                sizes="(max-width: 1020px) 90vw, 480px"
              />
              <div className="about__portrait-meta">
                <span className="about__portrait-tag">Spiti Valley</span>
                <span className="about__portrait-caption">At Key Monastery</span>
              </div>
            </Reveal>
            <Reveal className="about__resume" delay={0.1}>
              <Button
                className="btn"
                variant="solid"
                href={profile.resumeViewUrl}
                target="_blank"
                rel="noreferrer"
                endIcon={<ExternalLinkIcon size="16px" />}
              >
                View résumé
              </Button>
              <Button
                className="btn"
                href={profile.resumeDownloadUrl}
                download={profile.resumeDownloadName}
                endIcon={<DownloadIcon size="16px" />}
              >
                Download PDF
              </Button>
            </Reveal>
          </div>

          <div className="about__body">
            {profile.summary.map((paragraph, index) => (
              <Reveal
                as={Text}
                key={index}
                className="about__para"
                delay={0.06 + index * 0.08}
              >
                {paragraph}
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <KeyValueList
                className="about__facts"
                classNames={factParts}
                layout="stacked"
                columns={2}
                items={quickFacts}
              />
            </Reveal>
          </div>
        </div>

        <div className="about__capabilities">
          {capabilities.map((capability, index) => {
            const Icon = iconMap[capability.icon];
            return (
              <Reveal
                as={Tile}
                key={capability.id}
                className="cap-card card"
                delay={index * 0.07}
                y={30}
              >
                <div className="cap-card__top">
                  <Avatar className="cap-card__icon" variant="rounded">
                    <Icon size="20px" />
                  </Avatar>
                  <span className="cap-card__num">0{index + 1}</span>
                </div>
                <Text variant="h3" className="cap-card__title">
                  {capability.title}
                </Text>
                <Text className="cap-card__text">{capability.text}</Text>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
