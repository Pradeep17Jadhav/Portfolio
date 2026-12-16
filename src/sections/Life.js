import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { personal } from '../data/personal';
import { ArrowUpRightIcon, CoffeeIcon, iconMap } from '../components/Icons';
import './Life.css';

export default function Life() {
  return (
    <section id="life" className="section life" aria-label="Life beyond code">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="Off the clock"
          title={
            <>
              The human behind <em>the commits</em>.
            </>
          }
          sub={personal.lede}
        />

        <div className="life__grid">
          <Reveal className="now-card" y={30}>
            <div className="now-card__head">
              <span className="now-card__label">
                <span className="status-dot" aria-hidden="true" />
                Right now
              </span>
              <CoffeeIcon size={20} className="now-card__icon" />
            </div>

            <ul className="now-card__list">
              {personal.now.map((item) => (
                <li key={item.label}>
                  <span className="now-card__key">{item.label}</span>
                  <span className="now-card__val">{item.value}</span>
                </li>
              ))}
            </ul>

            <p className="now-card__foot">
              A little corner for the casual side — hobbies, photos and whatever I&rsquo;m
              into lately.
            </p>
          </Reveal>

          <div className="life__gallery">
            {personal.gallery.map((photo, index) => (
              <Reveal
                key={photo.caption}
                className="life-photo"
                delay={0.08 + index * 0.08}
                y={30}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="life-photo__tag">{photo.tag}</span>
                <span className="life-photo__caption">{photo.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="life__links">
          {personal.links.map((link, index) => {
            const Icon = iconMap[link.icon];
            return (
              <Reveal key={link.id} delay={index * 0.06} y={26}>
                <a className="life-link card" href={link.url} target="_blank" rel="noreferrer">
                  <span className="life-link__icon">
                    <Icon size={20} />
                  </span>
                  <span className="life-link__content">
                    <span className="life-link__title">{link.title}</span>
                    <span className="life-link__handle">{link.handle}</span>
                    <span className="life-link__desc">{link.desc}</span>
                  </span>
                  <span className="life-link__arrow" aria-hidden="true">
                    <ArrowUpRightIcon size={18} />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
