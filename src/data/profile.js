import resumeFile from '../resources/resume/Resume_Pradeep.pdf';
import profilePhoto from '../resources/images/profile.jpg';
import profileAvatar from '../resources/images/profile-avatar.jpg';

/**
 * Core profile content — edit here to update the hero, nav, contact and footer.
 */
export const profile = {
  name: 'Pradeep Jadhav',
  firstName: 'Pradeep',
  lastName: 'Jadhav',
  initials: 'PJ',
  photo: profilePhoto,
  avatar: profileAvatar,
  roles: ['Software Engineer', 'Full-Stack Developer', 'UI Engineer'],
  roleBadge: 'Senior UI Engineer (SDE 3) @ Reltio',
  heroLede:
    'I design and build fast, accessible, scalable web experiences — from pixel-perfect interfaces to the systems that power them.',
  summary: [
    "I'm a Software Engineer with 6 years 5 months of experience building web applications using React.js, Next.js, Node.js and TypeScript. Currently a Senior UI Engineer (SDE 3) at Reltio, an SAP company, where I'm leading the modernization of Bulk Match and driving FERN initiatives for the Match team.",
    "I've worked at product companies like Reltio, Informatica and Zeus Learning, contributing to high-quality products end to end. My expertise spans React.js, Next.js, TypeScript, Node.js and Java / Spring Boot, with a strong focus on clean code, frontend architecture, performance optimization and scalable design.",
  ],
  email: 'contact@pradeepjadhav.com',
  resumeViewUrl:
    'https://drive.google.com/file/d/1tvMtXHXbB6lxmnAvBdnkePjka7Bp5tzo/view?usp=sharing',
  resumeDownloadUrl: resumeFile,
  resumeDownloadName: 'Pradeep_Jadhav_Resume.pdf',
  portfolioRepo: 'https://github.com/Pradeep17Jadhav/Portfolio/',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@Pradeep17Jadhav',
      url: 'https://github.com/Pradeep17Jadhav/',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'pradeep-jadhav',
      url: 'https://www.linkedin.com/in/pradeep-jadhav/',
      icon: 'linkedin',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'PradeepJadhav',
      url: 'https://leetcode.com/PradeepJadhav/',
      icon: 'leetcode',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@pradeep_jadhav',
      url: 'https://www.instagram.com/pradeep_jadhav/',
      icon: 'instagram',
    },
  ],
};

export const heroStats = [
  { value: '6y 5m', label: 'Experience' },
  { value: '3', label: 'Product companies' },
  { value: '12', label: 'Certifications' },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'life', label: 'Life' },
];

export const marqueeItems = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Micro-frontends',
  'Design Systems',
  'Redux',
  'Java · Spring Boot',
  'Accessibility',
  'Performance',
  'Jest · RTL',
  'Scrum',
];
