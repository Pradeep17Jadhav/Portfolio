import cert1 from '../resources/images/certificates/thumbnail_1.jpg';
import cert2 from '../resources/images/certificates/thumbnail_2.jpg';
import cert3 from '../resources/images/certificates/thumbnail_3.jpg';
import cert4 from '../resources/images/certificates/thumbnail_4.jpg';
import cert5 from '../resources/images/certificates/thumbnail_5.jpg';
import cert6 from '../resources/images/certificates/thumbnail_6.jpg';
import cert7 from '../resources/images/certificates/thumbnail_7.jpg';
import cert8 from '../resources/images/certificates/thumbnail_8.jpg';
import cert9 from '../resources/images/certificates/thumbnail_9.jpg';
import cert10 from '../resources/images/certificates/thumbnail_10.jpg';
import cert11 from '../resources/images/certificates/thumbnail_11.jpg';
import cert12 from '../resources/images/certificates/thumbnail_12.jpg';

const certImages = [
  cert1,
  cert2,
  cert3,
  cert4,
  cert5,
  cert6,
  cert7,
  cert8,
  cert9,
  cert10,
  cert11,
  cert12,
];

const rawCertificates = [
  {
    name: 'Programming with Python',
    issuer: 'Internshala',
    href: 'https://trainings.internshala.com/verify_certificate',
  },
  {
    name: 'Python for Data Science',
    issuer: 'Cognitive Class',
    href: 'https://courses.cognitiveclass.ai/certificates/fd349dd20d31467c9ba0705af8716cb3',
  },
  {
    name: 'The Web Developer Bootcamp',
    issuer: 'Udemy',
    href: 'https://www.udemy.com/certificate/UC-CBZYQHZQ/',
  },
  {
    name: 'Machine Learning with Python',
    issuer: 'Cognitive Class',
    href: 'https://courses.cognitiveclass.ai/certificates/56ee20f03f334855989651e145d268b5',
  },
  {
    name: 'Machine Learning A-Z: Hands-On Python & R In Data Science',
    issuer: 'Udemy',
    href: 'https://www.udemy.com/certificate/UC-JY3QZ8YD/',
  },
  {
    name: 'Machine Learning by Andrew N.G.',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/832NRQ87FRCG',
  },
  {
    name: 'Introduction to TensorFlow for AI, ML, and DL',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/A8C7ESBQG383',
  },
  {
    name: 'Convolutional Neural Networks in TensorFlow',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/RH32NDER9VR8',
  },
  {
    name: 'Natural Language Processing in TensorFlow',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/NZRC6889XB6C',
  },
  {
    name: 'HackerRank Python Assessment',
    issuer: 'HackerRank',
    href: 'https://www.hackerrank.com/certificates/8691963192e8',
  },
  {
    name: 'HackerRank Problem Solving Assessment',
    issuer: 'HackerRank',
    href: 'https://www.hackerrank.com/certificates/3017e3d571e1',
  },
  {
    name: 'HackerRank JavaScript Assessment',
    issuer: 'HackerRank',
    href: 'https://www.hackerrank.com/certificates/d2c4eeadcacc',
  },
];

export const certificates = rawCertificates.map((cert, i) => ({
  ...cert,
  id: `cert-${i + 1}`,
  image: certImages[i],
  imageAlt: `${cert.name} certificate`,
}));

export const certificateIssuers = [
  'All',
  'Coursera',
  'HackerRank',
  'Udemy',
  'Cognitive Class',
  'Internshala',
];
