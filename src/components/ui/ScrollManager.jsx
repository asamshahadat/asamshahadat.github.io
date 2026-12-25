import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Hash links go to their section, new pages start at the top, and back/forward is left to the browser.
// Filters pass keepScroll, because they only change the address of the page someone is on
const ScrollManager = () => {
  const { pathname, hash, key, state } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== 'POP' && !state?.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key, state, navigationType]);

  return null;
};

export default ScrollManager;
