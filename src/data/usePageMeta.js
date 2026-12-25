import { useEffect } from 'react';
import { PERSON, PERSON_ID, fullMeta } from './pageMeta';

const setMeta = (selector, value) => {
  document.head.querySelector(selector)?.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
};

const addToHead = (tag, properties) => {
  const element = Object.assign(document.createElement(tag), properties);
  document.head.append(element);
  return () => element.remove();
};

// Keeps the head in sync with the current page. Takes one entry of PAGES, or projectMeta(project).
const usePageMeta = ({ person = false, noindex = false, ...page }) => {
  const { title, description, url, image } = fullMeta(page);

  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('link[rel="canonical"]', url);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:image"]', image);
  }, [title, description, url, image]);

  useEffect(() => {
    // The static about page already carries this tag, so replace it instead of adding a second one
    document.getElementById(PERSON_ID)?.remove();
    return person
      ? addToHead('script', { id: PERSON_ID, type: 'application/ld+json', textContent: JSON.stringify(PERSON) })
      : undefined;
  }, [person]);

  useEffect(() => (noindex ? addToHead('meta', { name: 'robots', content: 'noindex' }) : undefined), [noindex]);
};

export default usePageMeta;
