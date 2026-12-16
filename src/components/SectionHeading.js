import Reveal from './Reveal';

export default function SectionHeading({ index, eyebrow, title, sub, aside }) {
  return (
    <div className="section-head">
      <div className="section-head__main">
        <Reveal as="p" className="eyebrow" y={14}>
          {index ? `${index} — ` : ''}
          {eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.06}>
          {title}
        </Reveal>
        {sub ? (
          <Reveal as="p" className="section-sub" delay={0.12}>
            {sub}
          </Reveal>
        ) : null}
      </div>
      {aside ? (
        <Reveal className="section-head__aside" delay={0.15}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
