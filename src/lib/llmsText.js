import { person, site } from '../config/site';
import { capabilities, quickFacts } from '../data/about';
import { certificates } from '../data/certificates';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { featuredProject, projects } from '../data/projects';
import { recommendations } from '../data/recommendations';
import { skillGroups } from '../data/skills';
import { projectLinks } from './structuredData';

const bullets = (items) => items.map((item) => `- ${item}`).join('\n');

const jobText = (job) =>
  (job.roles ?? [job])
    .map(
      (role) =>
        `### ${role.designation}, ${job.company} (${role.duration})\n\n` +
        `Technologies: ${role.tech.join(', ')}\n\n${bullets(role.highlights)}`
    )
    .join('\n\n');

/** The whole portfolio as Markdown (https://llmstxt.org), from the same data as the page. */
export function llmsText() {
  return `# ${profile.name}

> ${site.description}

${profile.summary.join('\n\n')}

## Facts

${bullets([
  `Current role: ${profile.roleBadge}`,
  `Location: ${person.city}, ${person.country}`,
  ...quickFacts.map((fact) => `${fact.label}: ${fact.value}`),
])}

## Strengths

${bullets(capabilities.map((item) => `${item.title}: ${item.text}`))}

## Experience

${experience.map(jobText).join('\n\n')}

## Projects

${bullets(
  [featuredProject, ...projects].map((project) => {
    const [main, ...others] = projectLinks(project);
    const more = others.map((link) => ` [${link.label}](${link.href})`).join('');
    return `[${project.title}](${main.href}): ${project.tagline}. ${project.desc}${more}`;
  })
)}

## Skills

${bullets(
  skillGroups.map(
    (group) =>
      `${group.title}: ${[...group.skills.map((skill) => skill.name), ...group.extras].join(', ')}`
  )
)}

## Recommendations

${recommendations
  .map((rec) => `${rec.quote.map((text) => `> ${text}`).join('\n>\n')}\n\n— ${rec.name}, ${rec.headline}. ${rec.context}.`)
  .join('\n\n')}

## Certificates

${bullets(certificates.map((cert) => `[${cert.name}](${cert.href}), ${cert.issuer}`))}

## Contact

${bullets([
  `Website: ${site.url}/`,
  `Email: ${profile.email}`,
  ...profile.socials.map((social) => `${social.label}: ${social.url}`),
])}
`;
}
