const publicUrl = process.env.PUBLIC_URL || '';

export const featuredProject = {
  id: 'tradingreload',
  index: '01',
  title: 'TradingReload',
  tagline: 'Trading workspace UI',
  type: 'Live product',
  desc: 'A focused trading terminal concept — candlestick charting, a watchlist and a streamlined risk/reward order ticket, designed to keep decisions fast and the noise out of the way. Live in production and powered by my own open-source chart library.',
  tags: ['React', 'TypeScript', 'Charting', 'Live App'],
  image: `${publicUrl}/assets/trading-reload-ui.png`,
  imageAlt:
    'TradingReload interface showing a candlestick chart, watchlist and order ticket panel on a dark theme',
  links: [
    {
      label: 'Open live app',
      href: 'https://tradingreload.pradeepjadhav.com/',
    },
    {
      label: 'Chart on npm',
      href: 'https://www.npmjs.com/package/@pradeepjadhav/trading-reload-chart',
    },
  ],
};

export const projects = [
  {
    id: 'tradingreload-chart',
    index: '02',
    title: 'TradingReload Chart',
    tagline: 'Open-source npm package',
    desc: 'A fast, fully customizable candlestick chart library for React trading apps — drawing tools, draggable trade levels, indicator building blocks, alerts and synced charts, with zero dependencies beyond React.',
    tags: ['npm', 'React', 'TypeScript', 'Charting'],
    art: 'chart',
    href: 'https://www.npmjs.com/package/@pradeepjadhav/trading-reload-chart',
    linkLabel: 'View on npm',
  },
  {
    id: 'moneyreload',
    index: '03',
    title: 'MoneyReload',
    tagline: 'Personal finance workspace',
    desc: 'Financial calculators for SIPs, loans, fixed deposits, mortgages and income tax, plus a private workspace to track expenses, EMIs, investments, cards and goals.',
    tags: ['React', 'Fintech', 'Calculators', 'Live App'],
    art: 'money',
    href: 'https://moneyreload.pradeepjadhav.com/',
    linkLabel: 'Open live app',
  },
  {
    id: 'gloomp',
    index: '04',
    title: 'Gloomp',
    tagline: 'Chrome extension',
    desc: 'A privacy-first annotation and drawing extension that turns any webpage into a canvas — pens, shapes, text, laser pointer, screenshots and sticky drawings, all stored locally.',
    tags: ['Chrome Extension', 'JavaScript', 'Canvas', 'UX'],
    art: 'gloomp',
    links: [
      {
        label: 'Visit website',
        href: 'https://gloomp.pradeepjadhav.com/',
      },
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/gloomp-web-annotation-and/jcjeadkmbepodobpdbnppklheidlbmjd',
      },
    ],
  },
  {
    id: 'ping',
    index: '05',
    title: 'Ping Chatroom',
    tagline: 'Room chat application',
    desc: 'Ping is a group chat application built with WebSockets in Vanilla JS, React, Node.js and Express. Multiple people can join a room and chat in real time.',
    tags: ['React', 'Node.js', 'Express', 'WebSockets'],
    art: 'ping',
    href: 'https://github.com/Pradeep17Jadhav/Ping/',
  },
  {
    id: 'typing',
    index: '06',
    title: 'Typing Speed Challenge',
    tagline: 'Game',
    desc: 'A simple typing-speed challenge game built with React. Race the clock with words in sorted or random order and see how fast your fingers really are.',
    tags: ['React', 'Game', 'UX'],
    art: 'typing',
    href: 'https://github.com/Pradeep17Jadhav/TypingSpeedChallenge/',
  },
  {
    id: 'travelhood',
    index: '07',
    title: 'Travelhood',
    tagline: 'Tours & travels',
    desc: 'A responsive website for tours and travels, developed with React, Node.js and MongoDB Atlas — built to make planning the next getaway effortless.',
    tags: ['React', 'Node.js', 'MongoDB Atlas'],
    art: 'travel',
    href: 'https://github.com/Pradeep17Jadhav/Travelhood/',
  },
];
