import { useEffect, useRef, useState } from 'react';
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
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact" aria-label="Contact">
      <div className="container">
        <Reveal className="contact-card" y={30}>
          <div className="contact-card__glow" aria-hidden="true" />

          <p className="eyebrow contact-card__eyebrow">08 — Contact</p>
          <h2 className="contact-card__title">
            Have something in mind?
            <br />
            <em>Let&rsquo;s build it.</em>
          </h2>
          <p className="contact-card__sub">
            Based in Bangalore, India — whether it&rsquo;s a role, a product idea, or just a
            casual hello, my inbox is always open. I usually reply within a day.
          </p>

          <div className="contact-card__actions">
            <a className="btn btn--accent" href={`mailto:${profile.email}`}>
              Say hello
              <MailIcon size={17} />
            </a>
            <button
              type="button"
              className="btn btn--outline-light contact-card__copy"
              onClick={copyEmail}
              aria-label={`Copy email address ${profile.email}`}
            >
              <span className="contact-card__email">{profile.email}</span>
              {copied ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
              <span
                className={`contact-card__copied${copied ? ' is-visible' : ''}`}
                role="status"
                aria-live="polite"
              >
                {copied ? 'Copied!' : ''}
              </span>
            </button>
          </div>

          <div className="contact-card__links">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social"
                >
                  <Icon size={16} />
                  <span>{social.label}</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
