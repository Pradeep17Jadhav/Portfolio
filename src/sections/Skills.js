import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skillGroups } from '../data/skills';
import { iconMap } from '../components/Icons';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-label="Skills">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Skills"
          title={
            <>
              Tools I <em>think</em> in.
            </>
          }
          sub="A full-stack toolkit sharpened across product teams — from low-level languages to design systems, testing and developer experience."
        />

        <div className="skills__grid">
          {skillGroups.map((group, groupIndex) => {
            const Icon = iconMap[group.icon];
            const total = group.skills.length + group.extras.length;

            return (
              <Reveal
                key={group.id}
                className="skill-group card"
                delay={groupIndex * 0.06}
                y={28}
              >
                <div className="skill-group__head">
                  <span className="skill-group__icon">
                    <Icon size={19} />
                  </span>
                  <div className="skill-group__heading">
                    <h3 className="skill-group__title">{group.title}</h3>
                    <p className="skill-group__sub">{group.subtitle}</p>
                  </div>
                  <span className="skill-group__count" aria-label={`${total} skills`}>
                    {String(total).padStart(2, '0')}
                  </span>
                </div>

                <div className="skill-group__items">
                  {group.skills.map((skill) => (
                    <span className="skill-item" key={skill.name}>
                      <span className="skill-item__logo">
                        <img src={skill.logo} alt="" width="26" height="26" loading="lazy" />
                      </span>
                      {skill.name}
                    </span>
                  ))}
                  {group.extras.map((extra) => (
                    <span className="skill-extra" key={extra}>
                      {extra}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
