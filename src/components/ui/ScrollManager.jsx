import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Hash links go to their section, new pages start at the top, and back/forward is left to the browser
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;
