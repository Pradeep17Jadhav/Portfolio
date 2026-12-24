import { SectionHeader } from 'uireload/components/section-header';
import Reveal from './Reveal';

const parts = {
  copy: 'section-head__main',
  eyebrow: 'section-eyebrow',
  title: 'section-title',
  description: 'section-sub',
  actions: 'section-head__aside',
};

export default function SectionHeading({ index, eyebrow, title, sub, aside }) {
  return (
    <SectionHeader
      className="section-head"
      classNames={parts}
      eyebrow={
        <Reveal as="span" className="eyebrow" y={14}>
          {index ? `${index} — ` : ''}
          {eyebrow}
        </Reveal>
      }
      title={
        <Reveal as="span" className="section-head__line" delay={0.06}>
          {title}
        </Reveal>
      }
      description={
        sub ? (
          <Reveal as="span" className="section-head__line" delay={0.12}>
            {sub}
          </Reveal>
        ) : null
      }
      actions={aside ? <Reveal delay={0.15}>{aside}</Reveal> : null}
    />
  );
}
