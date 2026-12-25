import './layout.css';
import { Link, useLocation } from 'react-router-dom';
import { LINKS, externalProps } from '../../config';
import { isPortfolioRoute } from '../elements/routes';

const Footer = () => {
  const { pathname } = useLocation();
  // Portfolio pages are shared on Upwork, so they link to nothing else (see routes.js)
  const onUpwork = isPortfolioRoute(pathname);

  return (
    <footer className="site-footer">
      <div className="wrap site-footer-row">
        <Link to="/" className="site-footer-logo" aria-label="Shahadat, home">
          <img src="/img/logo-dark.svg" alt="" width="197" height="46" loading="lazy" />
        </Link>
        <a href={LINKS.upwork} {...externalProps}>Upwork</a>
        {!onUpwork && (
          <>
            <a href={LINKS.fiverr} {...externalProps}>Fiverr</a>
            <a href={LINKS.linkedin} {...externalProps}>LinkedIn</a>
            <a href={LINKS.github} {...externalProps}>GitHub</a>
          </>
        )}
        <p>S M Shahadat Hossain, Bangladesh</p>
      </div>
    </footer>
  );
};

export default Footer;
