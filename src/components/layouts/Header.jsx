import './layout.css';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LINKS, externalProps } from '../../config';
import { isPortfolioRoute } from '../elements/routes';

const DESKTOP = '(min-width: 900px)';

const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const close = () => setOpen(false);

  // While the phone menu is open: page locked, focus kept inside, Escape closes
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const button = toggle.current;
    const media = window.matchMedia(DESKTOP);
    const behind = document.querySelectorAll('main, footer');

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'Tab') {
        const items = [...header.current.querySelectorAll('a, button')];
        const edge = event.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge) {
          event.preventDefault();
          (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        }
      }
    };

    behind.forEach((element) => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    media.addEventListener('change', close);

    return () => {
      behind.forEach((element) => { element.inert = false; });
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', close);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className={open ? 'site-header is-open' : 'site-header'} ref={header}>
      <div className="wrap site-header-row">
        <Link to="/" className="site-logo" aria-label="Shahadat, home" onClick={close}>
          <img src="/img/logo-light.svg" alt="" width="248" height="58" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d={open ? 'M6 6l20 20M26 6L6 26' : 'M3 7h26M3 16h26M3 25h26'} />
          </svg>
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          <NavLink to="/portfolio" onClick={close}>Work</NavLink>
          <Link to="/#services" onClick={close}>Services</Link>
          <NavLink to="/reviews" onClick={close}>Reviews</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          {isPortfolioRoute(pathname) ? (
            <a href={LINKS.upwork} className="btn btn--mist" onClick={close} {...externalProps}>Hire me on Upwork</a>
          ) : (
            <Link to="/#contact" className="btn btn--mist" onClick={close}>Start a project</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
