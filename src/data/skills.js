import c from '../resources/images/skills/C.webp';
import cpp from '../resources/images/skills/CPP.webp';
import csharp from '../resources/images/skills/CS.webp';
import python from '../resources/images/skills/Python.webp';
import java from '../resources/images/skills/Java.webp';
import javascript from '../resources/images/skills/Javascript.webp';
import html from '../resources/images/skills/HTML.webp';
import css from '../resources/images/skills/CSS.webp';
import react from '../resources/images/skills/ReactJs.webp';
import node from '../resources/images/skills/NodeJs.webp';
import php from '../resources/images/skills/PHP.webp';
import sql from '../resources/images/skills/SQL.webp';
import mongodb from '../resources/images/skills/MongoDB.webp';
import git from '../resources/images/skills/Git.webp';
import bootstrap from '../resources/images/skills/Bootstrap.webp';
import jquery from '../resources/images/skills/jQuery.webp';

export const skillGroups = [
  {
    id: 'languages',
    icon: 'code',
    title: 'Languages',
    subtitle: 'The vocabulary',
    skills: [
      { name: 'C', logo: c },
      { name: 'C++', logo: cpp },
      { name: 'C#', logo: csharp },
      { name: 'Python', logo: python },
      { name: 'Java', logo: java },
      { name: 'JavaScript', logo: javascript },
      { name: 'SQL', logo: sql },
    ],
    extras: ['TypeScript'],
  },
  {
    id: 'frontend',
    icon: 'layout',
    title: 'Frontend',
    subtitle: 'Where I feel at home',
    skills: [
      { name: 'React.js', logo: react },
      { name: 'HTML', logo: html },
      { name: 'CSS', logo: css },
      { name: 'Bootstrap', logo: bootstrap },
      { name: 'jQuery', logo: jquery },
    ],
    extras: [
      'Next.js',
      'Redux',
      'Redux Saga',
      'Material UI',
      'WebSockets',
      'Figma',
      'CSS Modules',
      'Micro-frontends',
    ],
  },
  {
    id: 'backend',
    icon: 'server',
    title: 'Backend & Data',
    subtitle: 'Behind the interface',
    skills: [
      { name: 'Node.js', logo: node },
      { name: 'PHP', logo: php },
      { name: 'MongoDB', logo: mongodb },
    ],
    extras: ['Spring Boot', 'Express.js', 'MySQL', 'REST APIs'],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: 'Tools & Practices',
    subtitle: 'How the work gets shipped',
    skills: [{ name: 'Git', logo: git }],
    extras: [
      'Jest',
      'React Testing Library',
      'CodeceptJS',
      'Mockito',
      'Enzyme',
      'Jira',
      'Jenkins',
      'Bitbucket',
      'Agile · Scrum',
      'Data Structures & Algorithms',
      'Chrome Extensions',
      'PDFium',
      'Google Classroom & Drive APIs',
    ],
  },
];
