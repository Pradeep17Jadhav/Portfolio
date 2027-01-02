import deskImage from '../resources/images/desk.jpg';
import workspaceImage from '../resources/images/intro_background.jpg';
import spitiCoupleChicham from '../resources/images/spiti/spiti-couple-chicham.jpg';
import spitiCoupleBike from '../resources/images/spiti/spiti-couple-bike.jpg';
import spitiStupa from '../resources/images/spiti/spiti-stupa.jpg';
import spitiBike from '../resources/images/spiti/spiti-bike.jpg';
import spitiChicham from '../resources/images/spiti/spiti-chicham.jpg';
import spitiBuddha from '../resources/images/spiti/spiti-buddha.jpg';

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
  trip: {
    eyebrow: 'Photo diary',
    title: 'Spiti Valley',
    note: 'Six frames from a road trip through the cold desert — stupas, bridges, mountain roads and my favourite co-traveller.',
    photos: [
      {
        src: spitiCoupleChicham,
        caption: 'Us, at Chicham Bridge',
        tag: 'Spiti Valley',
        alt: 'Pradeep and his wife smiling together in front of Chicham Bridge',
      },
      {
        src: spitiCoupleBike,
        caption: 'Two-up through Spiti',
        tag: 'Road trip',
        alt: 'Pradeep and his wife sitting on a motorcycle in riding gear in Spiti Valley',
      },
      {
        src: spitiStupa,
        caption: 'Quiet company at the stupa',
        tag: 'Spiti Valley',
        alt: 'Pradeep sitting on the steps of a golden stupa with a mountain dog resting beside him',
      },
      {
        src: spitiBike,
        caption: 'Mountain therapy',
        tag: 'On the road',
        alt: 'Pradeep in riding gear sitting on a motorcycle with snow-capped mountains in the distance',
      },
      {
        src: spitiChicham,
        caption: 'Chicham Bridge',
        tag: 'Landmark',
        alt: 'Pradeep standing at the entrance of Chicham Bridge under colourful prayer flags',
      },
      {
        src: spitiBuddha,
        caption: "Under the Buddha's gaze",
        tag: 'Spiti Valley',
        alt: 'Pradeep standing in front of a large colourful Buddha statue with mountains behind',
      },
    ],
  },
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
