import { forwardRef } from 'react';
import { Avatar } from 'uireload/components/avatar';
import { Container } from 'uireload/components/container';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { recommendations } from '../data/recommendations';
import { LinkedinIcon } from '../components/Icons';
import './Recommendations.css';

const FigureTile = forwardRef((props, ref) => <Tile as="figure" {...props} ref={ref} />);

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      className="section recommendations"
      aria-label="Recommendations"
    >
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Recommendations"
          title={
            <>
              Kind words from <em>teammates</em>.
            </>
          }
          sub="Notes from people I've shipped alongside — on craft, ownership and what it's like to build together."
        />

        <div className="recs__grid">
          {recommendations.map((rec, index) => (
            <Reveal
              as={FigureTile}
              key={rec.id}
              className="rec-card"
              delay={index * 0.1}
              y={30}
            >
              <div className="rec-card__top">
                <span className="rec-card__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <span className="rec-card__meta">
                  {rec.context} · {rec.date}
                </span>
              </div>

              <blockquote className="rec-card__quote">
                {rec.quote.map((paragraph, i) => (
                  <Text key={i}>{paragraph}</Text>
                ))}
              </blockquote>

              <figcaption className="rec-card__person">
                <Avatar className="rec-card__avatar" initials={rec.initials} aria-hidden="true" />
                <span className="rec-card__who">
                  <span className="rec-card__name">{rec.name}</span>
                  <span className="rec-card__headline">{rec.headline}</span>
                  <span className="rec-card__relation">{rec.relationship}</span>
                </span>
                <LinkedinIcon size="16px" className="rec-card__li" aria-label="Recommendation from LinkedIn" />
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
