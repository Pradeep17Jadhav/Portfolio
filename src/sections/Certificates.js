'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from 'uireload';
import { Chip } from 'uireload/components/chip';
import { Container } from 'uireload/components/container';
import { Tile } from 'uireload/components/tile';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { certificates, certificateIssuers } from '../data/certificates';
import { ArrowUpRightIcon } from '../components/Icons';
import './Certificates.css';

const EASE = [0.22, 1, 0.36, 1];
const MotionTile = motion.create(Tile);
const filterParts = { label: 'cert-filter__label' };

export default function Certificates() {
  const [filter, setFilter] = useState('All');
  const reduceMotion = usePrefersReducedMotion();

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? certificates
        : certificates.filter((cert) => cert.issuer === filter),
    [filter]
  );

  return (
    <section
      id="certifications"
      className="section section--tint certificates"
      aria-label="Certifications"
    >
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Certifications"
          title={
            <>
              Always <em>learning</em>.
            </>
          }
          sub="Twelve verified certificates across web development, Python, machine learning and problem solving — because curiosity doesn't clock out."
        />

        <Reveal
          className="cert-filters"
          delay={0.05}
          role="group"
          aria-label="Filter certificates by issuer"
        >
          {certificateIssuers.map((issuer) => {
            const count =
              issuer === 'All'
                ? certificates.length
                : certificates.filter((cert) => cert.issuer === issuer).length;

            return (
              <Chip
                key={issuer}
                intent="button"
                variant="outlined"
                className="cert-filter"
                classNames={filterParts}
                selected={filter === issuer}
                onClick={() => setFilter(issuer)}
              >
                {issuer}
                <span className="cert-filter__count">{count}</span>
              </Chip>
            );
          })}
        </Reveal>

        <motion.div layout className="cert-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((cert) => (
              <MotionTile
                key={cert.id}
                layout
                href={cert.href}
                target="_blank"
                rel="noreferrer"
                className="cert-card card"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <span className="cert-card__thumb">
                  <Image
                    src={cert.image}
                    alt={cert.imageAlt}
                    sizes="(max-width: 680px) 90vw, 360px"
                  />
                </span>
                <span className="cert-card__body">
                  <span className="cert-card__issuer">{cert.issuer}</span>
                  <span className="cert-card__name">{cert.name}</span>
                  <span className="cert-card__arrow" aria-hidden="true">
                    <ArrowUpRightIcon size="15px" />
                  </span>
                </span>
              </MotionTile>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
