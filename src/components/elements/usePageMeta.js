import { useEffect } from 'react';
import { EMAIL, LINKS } from '../../config';

export const SITE_URL = 'https://shahadatdev.com';
export const SITE_NAME = 'S M Shahadat Hossain';
export const DEFAULT_TITLE = 'S M Shahadat Hossain - WordPress & Front-End Developer';
export const DEFAULT_DESCRIPTION = 'WordPress & Front-End Developer with 8+ years of web development experience, specializing in modern WordPress development, Gutenberg/FSE, website migrations, responsive front-end development, and technical troubleshooting.';

// Contact details for search engines. Added by script on the pages that may show them,
// never in index.html, because that file is also served for portfolio pages shared on Upwork.
const PERSON = {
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

const setMeta = (selector, value) => {
  const element = document.head.querySelector(selector);
  element?.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
};

// Adds a head tag for as long as the page is open
const useHeadTag = (active, create) => {
  useEffect(() => {
    if (!active) {
      return undefined;
    }
    const element = create();
    document.head.append(element);
    return () => element.remove();
  }, [active, create]);
};

const createPerson = () => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(PERSON);
  return script;
};

const createNoindex = () => {
  const meta = document.createElement('meta');
  meta.name = 'robots';
  meta.content = 'noindex';
  return meta;
};

// Keeps title, description, canonical and social tags in sync with the current page
const usePageMeta = ({ title, description = DEFAULT_DESCRIPTION, path = '/', person = false, noindex = false }) => {
  useEffect(() => {
    const fullTitle = title ? `${title} - ${SITE_NAME}` : DEFAULT_TITLE;
    const url = `${SITE_URL}${path}`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', description);
    setMeta('link[rel="canonical"]', url);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description, path]);

  useHeadTag(person, createPerson);
  useHeadTag(noindex, createNoindex);
};

export default usePageMeta;
