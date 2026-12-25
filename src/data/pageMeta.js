// Titles, descriptions and structured data. Used in the browser and by scripts/generate-pages.js,
// so this file (and what it imports) must stay plain JavaScript.
import { EMAIL, LINKS } from '../config.js';

export const SITE_URL = 'https://shahadatdev.com';
export const SITE_NAME = 'S M Shahadat Hossain';

const DEFAULT_TITLE = 'S M Shahadat Hossain - WordPress & Front-End Developer';
const DEFAULT_DESCRIPTION = 'WordPress & Front-End Developer with 8+ years of web development experience, specializing in modern WordPress development, Gutenberg/FSE, website migrations, responsive front-end development, and technical troubleshooting.';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export const PAGES = {
  home: { path: '/', person: true },
  about: {
    path: '/about',
    title: 'About',
    description: 'My journey with code started in 2011. In 2018, that curiosity became my profession. Where I worked, what I studied and what I work with.',
    person: true,
  },
  reviews: {
    path: '/reviews',
    title: 'Client reviews',
    description: 'Every review from my Upwork and Fiverr profiles, copied word for word.',
  },
  portfolio: {
    path: '/portfolio',
    title: 'Work',
    description: 'Client work, in-house work and my own designs are kept apart, so you always know which is which.',
  },
};

export const projectMeta = (project) => ({
  path: `/portfolio/${project.id}`,
  title: project.title,
  description: project.description,
  image: project.images?.[0],
});

// Fills the gaps: every page ends up with a full title, description, address and share image
export const fullMeta = ({ path, title, description, image }) => ({
  title: title ? `${title} - ${SITE_NAME}` : DEFAULT_TITLE,
  description: description || DEFAULT_DESCRIPTION,
  url: `${SITE_URL}${path}`,
  image: image || DEFAULT_IMAGE,
});

// Contact details for search engines, on the home and about page only. Never put them in index.html:
// that file is also served for portfolio pages, which are shared on Upwork.
export const PERSON_ID = 'person-data';
export const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/img/shahadat.webp`,
  jobTitle: 'WordPress & Front-End Developer',
  email: `mailto:${EMAIL}`,
  knowsAbout: ['WordPress', 'Gutenberg', 'Full Site Editing', 'Website Migration', 'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'React', 'Tailwind CSS', 'Laravel'],
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: "The People's University of Bangladesh" }],
  sameAs: Object.values(LINKS),
};
