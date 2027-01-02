import Image from 'next/image';
import { Avatar } from 'uireload/components/avatar';
import { Chip } from 'uireload/components/chip';
import { Container } from 'uireload/components/container';
import { KeyValueList } from 'uireload/components/key-value-list';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { personal } from '../data/personal';
import { ArrowUpRightIcon, CoffeeIcon, iconMap } from '../components/Icons';
import './Life.css';

const statusParts = { dot: 'status-dot' };
const nowParts = { item: 'now-card__item', label: 'now-card__key', value: 'now-card__val' };

export default function Life() {
  return (
    <section id="life" className="section life" aria-label="Life beyond code">
      <Container>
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
          <Reveal as={Tile} className="now-card" y={30}>
            <div className="now-card__head">
              <Chip variant="status" className="now-card__label" classNames={statusParts}>
                Right now
              </Chip>
              <CoffeeIcon size="20px" className="now-card__icon" />
            </div>

            <KeyValueList
              className="now-card__list"
              classNames={nowParts}
              layout="stacked"
              items={personal.now}
            />

            <Text className="now-card__foot">
              A little corner for the casual side — hobbies, photos and whatever I&rsquo;m
              into lately.
            </Text>
          </Reveal>

          <div className="life__gallery">
            {personal.gallery.map((photo, index) => (
              <Reveal
                as={Tile}
                key={photo.caption}
                className="life-photo"
                delay={0.08 + index * 0.08}
                y={30}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(max-width: 680px) 50vw, 400px"
                />
                <Chip className="life-photo__tag">{photo.tag}</Chip>
                <span className="life-photo__caption">{photo.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="trip">
          <Reveal className="trip__head" y={24}>
            <div>
              <span className="trip__eyebrow">{personal.trip.eyebrow}</span>
              <Text variant="h3" className="trip__title">
                {personal.trip.title}
              </Text>
            </div>
            <Text className="trip__note">{personal.trip.note}</Text>
          </Reveal>

          <div className="trip__gallery">
            {personal.trip.photos.map((photo, index) => (
              <Reveal
                as={Tile}
                key={photo.caption}
                className="trip-photo card"
                delay={index * 0.05}
                y={26}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(max-width: 680px) 50vw, 400px"
                />
                <Chip className="trip-photo__tag">{photo.tag}</Chip>
                <span className="trip-photo__caption">{photo.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="life__links">
          {personal.links.map((link, index) => {
            const Icon = iconMap[link.icon];
            return (
              <Reveal key={link.id} delay={index * 0.06} y={26}>
                <Tile className="life-link card" href={link.url} target="_blank" rel="noreferrer">
                  <Avatar className="life-link__icon" variant="rounded">
                    <Icon size="20px" />
                  </Avatar>
                  <span className="life-link__content">
                    <span className="life-link__title">{link.title}</span>
                    <span className="life-link__handle">{link.handle}</span>
                    <span className="life-link__desc">{link.desc}</span>
                  </span>
                  <span className="life-link__arrow" aria-hidden="true">
                    <ArrowUpRightIcon size="18px" />
                  </span>
                </Tile>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
