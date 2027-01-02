'use client';

import { useClipboard } from 'uireload';
import { Button } from 'uireload/components/button';
import { Container } from 'uireload/components/container';
import { Link } from 'uireload/components/link';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import { profile } from '../data/profile';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  iconMap,
} from '../components/Icons';
import './Contact.css';

export default function Contact() {
  const { copy, copied } = useClipboard({ timeout: 2200 });

  return (
    <section id="contact" className="section contact" aria-label="Contact">
      <Container>
        <Reveal as={Tile} className="contact-card" y={30}>
          <div className="contact-card__glow" aria-hidden="true" />

          <Text className="eyebrow contact-card__eyebrow">08 — Contact</Text>
          <Text variant="h2" className="contact-card__title">
            Have something in mind?
            <br />
            <em>Let&rsquo;s build it.</em>
          </Text>
          <Text className="contact-card__sub">
            Based in Bangalore, India — whether it&rsquo;s a role, a product idea, or just a
            casual hello, my inbox is always open. I usually reply within a day.
          </Text>

          <div className="contact-card__actions">
            <Button
              className="btn"
              variant="solid"
              tone="primary"
              href={`mailto:${profile.email}`}
              endIcon={<MailIcon size="17px" />}
            >
              Say hello
            </Button>
            <Button
              className="btn contact-card__copy"
              onClick={() => copy(profile.email)}
              aria-label={`Copy email address ${profile.email}`}
              endIcon={
                <>
                  {copied ? <CheckIcon size="17px" /> : <CopyIcon size="17px" />}
                  <span
                    className={`contact-card__copied${copied ? ' is-visible' : ''}`}
                    role="status"
                    aria-live="polite"
                  >
                    {copied ? 'Copied!' : ''}
                  </span>
                </>
              }
            >
              <span className="contact-card__email">{profile.email}</span>
            </Button>
          </div>

          <div className="contact-card__links">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <Link
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social"
                >
                  <Icon size="16px" />
                  <span>{social.label}</span>
                  <ArrowUpRightIcon size="13px" />
                </Link>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
