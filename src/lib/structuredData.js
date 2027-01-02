import { absoluteUrl, person, site } from '../config/site';
import { certificates } from '../data/certificates';
import { profile } from '../data/profile';
import { featuredProject, projects } from '../data/projects';
import { skillGroups } from '../data/skills';

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;
const pageId = `${site.url}/#webpage`;

export const projectLinks = (project) =>
  project.links ?? [{ label: project.linkLabel ?? 'View on GitHub', href: project.href }];

const isPackageOrRepo = (href) => /(npmjs|github)\.com/.test(href);

function projectNode(project) {
  const links = projectLinks(project).map((link) => link.href);
  const repository = links.find((href) => href.includes('github.com'));

  return {
    '@type': links.some(isPackageOrRepo) ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${site.url}/#project-${project.id}`,
    name: project.title,
    description: project.desc,
    url: links[0],
    sameAs: links.slice(1),
    keywords: project.tags.join(', '),
    ...(repository ? { codeRepository: repository } : {}),
    author: { '@id': personId },
  };
}

/** The schema.org graph of the page: who it is about, the site, and the work shown on it. */
export function structuredData() {
  const allProjects = [featuredProject, ...projects];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        givenName: profile.firstName,
        familyName: profile.lastName,
        url: `${site.url}/`,
        image: {
          '@type': 'ImageObject',
          url: absoluteUrl(site.photo.path),
          width: site.photo.width,
          height: site.photo.height,
        },
        description: profile.summary[0],
        jobTitle: person.jobTitle,
        email: `mailto:${profile.email}`,
        worksFor: { '@type': 'Organization', ...person.employer },
        alumniOf: { '@type': 'CollegeOrUniversity', ...person.university },
        address: {
          '@type': 'PostalAddress',
          addressLocality: person.city,
          addressRegion: person.region,
          addressCountry: person.countryCode,
        },
        knowsAbout: skillGroups.flatMap((group) => [
          ...group.skills.map((skill) => skill.name),
          ...group.extras,
        ]),
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: person.degree,
            recognizedBy: { '@type': 'CollegeOrUniversity', ...person.university },
          },
          ...certificates.map((cert) => ({
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'certificate',
            name: cert.name,
            url: cert.href,
            recognizedBy: { '@type': 'Organization', name: cert.issuer },
          })),
        ],
        sameAs: profile.socials.map((social) => social.url),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${site.url}/`,
        name: profile.name,
        description: site.description,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': pageId,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        hasPart: allProjects.map((project) => ({ '@id': `${site.url}/#project-${project.id}` })),
      },
      ...allProjects.map(projectNode),
    ],
  };
}

/** JSON for a `<script>`: `<` is escaped, so that no text can close the tag. */
export const toJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
