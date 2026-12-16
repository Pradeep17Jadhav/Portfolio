import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { recommendations } from '../data/recommendations';
import { LinkedinIcon } from '../components/Icons';
import './Recommendations.css';

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      className="section recommendations"
      aria-label="Recommendations"
    >
      <div className="container">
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
              as="figure"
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
                  <p key={i}>{paragraph}</p>
                ))}
              </blockquote>

              <figcaption className="rec-card__person">
                <span className="rec-card__avatar" aria-hidden="true">
                  {rec.initials}
                </span>
                <span className="rec-card__who">
                  <span className="rec-card__name">{rec.name}</span>
                  <span className="rec-card__headline">{rec.headline}</span>
                  <span className="rec-card__relation">{rec.relationship}</span>
                </span>
                <LinkedinIcon size={16} className="rec-card__li" aria-label="Recommendation from LinkedIn" />
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
