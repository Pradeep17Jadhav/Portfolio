import deskImage from '../resources/images/desk.jpg';
import workspaceImage from '../resources/images/intro_background.jpg';

/**
 * Personal corner — the casual side of the portfolio.
 * Swap these values for your own photos, hobbies and "currently" list.
 */
export const personal = {
  lede: "Work is what I do, not the whole story. When I'm away from the keyboard, this is where the casual, curious, off-the-clock side lives.",
  now: [
    { label: 'Building', value: 'Side projects & UI experiments' },
    { label: 'Learning', value: "Whatever's next on the roadmap" },
    { label: 'Off-screen', value: 'Coffee, long walks & good conversations' },
  ],
  gallery: [
    {
      src: deskImage,
      caption: 'The desk',
      tag: 'Process',
      alt: 'Black and white flat-lay of a sketchbook, pencils and a tablet on a wooden desk',
    },
    {
      src: workspaceImage,
      caption: 'Fuel & focus',
      tag: 'Ritual',
      alt: 'Top-down view of a laptop, coffee cup and wireframe sketches on a workspace',
    },
  ],
  links: [
    {
      id: 'instagram',
      icon: 'instagram',
      title: 'Life in frames',
      handle: '@pradeep_jadhav',
      desc: 'Photos, moments and everything off the clock.',
      url: 'https://www.instagram.com/pradeep_jadhav/',
    },
    {
      id: 'github',
      icon: 'github',
      title: 'Code & experiments',
      handle: 'Pradeep17Jadhav',
      desc: 'Open-source side quests and weekend builds.',
      url: 'https://github.com/Pradeep17Jadhav/',
    },
    {
      id: 'leetcode',
      icon: 'leetcode',
      title: 'Sharpening the craft',
      handle: 'PradeepJadhav',
      desc: 'Data structures, algorithms and problem solving.',
      url: 'https://leetcode.com/PradeepJadhav/',
    },
  ],
};
