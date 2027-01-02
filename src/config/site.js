/**
 * What search engines, AI assistants and link previews are told about the site.
 * The page's own copy is in `src/data`.
 */
export const site = {
  /** The one address of the site. Canonical links, the sitemap and the structured data are built from it. */
  url: 'https://www.pradeepjadhav.com',
  title: 'Pradeep Jadhav — Senior UI Engineer & Full-Stack Developer',
  description:
    'Pradeep Jadhav is a Senior UI Engineer at Reltio, an SAP company, in Bangalore, India, building fast, accessible web apps with React, TypeScript and Node.js.',
  locale: 'en_US',
  photo: { path: '/images/pradeep-jadhav.jpg', width: 720, height: 960 },
  analyticsId: 'G-7HH32MSTKJ',
  themeColor: { light: '#f3f0e9', dark: '#09090a' },
};

/** Facts about the person that the page tells in prose, in a form for structured data. */
export const person = {
  jobTitle: 'Senior UI Engineer',
  city: 'Bangalore',
  region: 'Karnataka',
  country: 'India',
  countryCode: 'IN',
  employer: { name: 'Reltio', url: 'https://www.reltio.com/' },
  university: { name: 'University of Mumbai', url: 'https://mu.ac.in/' },
  degree: 'B.Sc. in Information Technology',
};

export const absoluteUrl = (path) => new URL(path, site.url).href;
