import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';
import { ChevronDownIcon } from '../components/Icons';
import './Experience.css';

const EASE = [0.22, 1, 0.36, 1];

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="section section--tint experience" aria-label="Experience">
      <div className="container">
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
              <article
                key={job.id}
                className={`exp-item card${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="exp-item__head"
                  onClick={() => toggle(job.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="exp-item__logo">
                    <img
                      src={job.logo}
                      alt={`${job.company} logo`}
                      width="38"
                      height="38"
                      loading="lazy"
                    />
                  </span>

                  <span className="exp-item__meta">
                    <span className="exp-item__company-row">
                      <span className="exp-item__company">{job.company}</span>
                      {job.current ? (
                        <span className="chip chip--accent exp-item__current">Current</span>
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
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      className="exp-item__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0.01 : 0.42,
                        ease: EASE,
                      }}
                    >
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
                                    <h3 className="exp-role__title">{role.designation}</h3>
                                    <span className="exp-role__duration">{role.duration}</span>
                                  </div>
                                  {role.badge ? (
                                    <span
                                      className={`chip exp-role__badge${
                                        role.badgeStyle === 'accent' ? ' chip--accent' : ''
                                      }`}
                                    >
                                      {role.badge}
                                    </span>
                                  ) : null}
                                </div>

                                <div className="exp-item__tags">
                                  {role.tech.map((tech) => (
                                    <span className="chip" key={tech}>
                                      {tech}
                                    </span>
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
                                <span className="chip" key={tech}>
                                  {tech}
                                </span>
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
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
