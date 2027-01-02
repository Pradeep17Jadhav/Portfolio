import Image from 'next/image';
import { Avatar } from 'uireload/components/avatar';
import { Chip } from 'uireload/components/chip';
import { Container } from 'uireload/components/container';
import { Text } from 'uireload/components/text';
import { Tile } from 'uireload/components/tile';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skillGroups } from '../data/skills';
import { iconMap } from '../components/Icons';
import './Skills.css';

const skillParts = { icon: 'skill-item__logo' };

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-label="Skills">
      <Container>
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
                as={Tile}
                key={group.id}
                className="skill-group card"
                delay={groupIndex * 0.06}
                y={28}
              >
                <div className="skill-group__head">
                  <Avatar className="skill-group__icon" variant="rounded">
                    <Icon size="19px" />
                  </Avatar>
                  <div className="skill-group__heading">
                    <Text variant="h3" className="skill-group__title">
                      {group.title}
                    </Text>
                    <Text className="skill-group__sub">{group.subtitle}</Text>
                  </div>
                  <Chip className="skill-group__count" aria-label={`${total} skills`}>
                    {String(total).padStart(2, '0')}
                  </Chip>
                </div>

                <div className="skill-group__items">
                  {group.skills.map((skill) => (
                    <Chip
                      className="skill-item"
                      classNames={skillParts}
                      key={skill.name}
                      icon={<Image src={skill.logo} alt="" width={26} height={26} />}
                    >
                      {skill.name}
                    </Chip>
                  ))}
                  {group.extras.map((extra) => (
                    <Chip className="skill-extra" key={extra}>
                      {extra}
                    </Chip>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
