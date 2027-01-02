'use client';

import { useState } from 'react';
import { Avatar } from 'uireload/components/avatar';
import { Chip } from 'uireload/components/chip';
import { Collapse } from 'uireload/components/collapse';
import { Container } from 'uireload/components/container';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';
import { ChevronDownIcon } from '../components/Icons';
import './Experience.css';

const logoProps = { img: { width: 38, height: 38, loading: 'lazy' } };

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="section section--tint experience" aria-label="Experience">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <>
              Where I&rsquo;ve <em>built</em> things.
            </>
          }
          sub="Product companies, hard problems and a lot of shipped code — 6 years 5 months of turning ambiguous ideas into reliable software."
          aside={
            <div className="exp-aside">
              <span className="exp-aside__years">
                2020 <span aria-hidden="true">→</span> Now
              </span>
              <span className="exp-aside__label">3 product companies</span>
            </div>
          }
        />

        <div className="exp-list">
          {experience.map((job) => {
            const isOpen = openId === job.id;
            const panelId = `exp-panel-${job.id}`;

            return (
              <Tile
                as="article"
                key={job.id}
                className={`exp-item card${isOpen ? ' is-open' : ''}`}
              >
                <h3 className="exp-item__heading">
                <button
                  type="button"
                  className="exp-item__head"
                  onClick={() => toggle(job.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <Avatar
                    className="exp-item__logo"
                    variant="rounded"
                    fit="contain"
                    src={job.logo.src}
                    alt={`${job.company} logo`}
                    slotProps={logoProps}
                  />

                  <span className="exp-item__meta">
                    <span className="exp-item__company-row">
                      <span className="exp-item__company">{job.company}</span>
                      {job.current ? (
                        <Chip tone="primary" className="chip exp-item__current">
                          Current
                        </Chip>
                      ) : null}
                    </span>
                    <span className="exp-item__role">{job.designation}</span>
                    <span className="exp-item__duration">
                      {job.duration}
                      {job.roles ? ` · ${job.roles.length} roles` : ''}
                    </span>
                  </span>

                  <span
                    className={`exp-item__toggle${isOpen ? ' is-open' : ''}`}
                    aria-hidden="true"
                  >
                    <ChevronDownIcon size="18px" />
                  </span>
                </button>
                </h3>

                <Collapse id={panelId} className="exp-item__panel" in={isOpen}>
                      <div className="exp-item__panel-inner">
                        {job.roles ? (
                          <div className="exp-roles">
                            {job.roles.map((role) => (
                              <section
                                className="exp-role"
                                key={role.id}
                                aria-label={`${role.designation}, ${role.duration}`}
                              >
                                <div className="exp-role__head">
                                  <div className="exp-role__heading">
                                    <Text variant="h3" as="h4" className="exp-role__title">
                                      {role.designation}
                                    </Text>
                                    <span className="exp-role__duration">{role.duration}</span>
                                  </div>
                                  {role.badge ? (
                                    <Chip
                                      tone={role.badgeStyle === 'accent' ? 'primary' : 'neutral'}
                                      className="chip exp-role__badge"
                                    >
                                      {role.badge}
                                    </Chip>
                                  ) : null}
                                </div>

                                <div className="exp-item__tags">
                                  {role.tech.map((tech) => (
                                    <Chip className="chip" key={tech}>
                                      {tech}
                                    </Chip>
                                  ))}
                                </div>

                                <ul className="exp-item__list">
                                  {role.highlights.map((highlight, index) => (
                                    <li key={index}>
                                      <span className="exp-item__bullet" aria-hidden="true" />
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>
                              </section>
                            ))}
                          </div>
                        ) : (
                          <>
                            <div className="exp-item__tags">
                              {job.tech.map((tech) => (
                                <Chip className="chip" key={tech}>
                                  {tech}
                                </Chip>
                              ))}
                            </div>

                            <ul className="exp-item__list">
                              {job.highlights.map((highlight, index) => (
                                <li key={index}>
                                  <span className="exp-item__bullet" aria-hidden="true" />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                </Collapse>
              </Tile>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
