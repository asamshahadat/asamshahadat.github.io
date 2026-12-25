import './layout.css';
import { Link, useLocation } from 'react-router-dom';
import { LINKS, externalProps } from '../../config';
import { isPortfolioRoute } from '../../data/routes';
import ToolLogo from '../ui/ToolLogo';

// [key in LINKS and logos.svg, name, brand colour]
const social = [
  ['upwork', 'Upwork', '#14a800'],
  ['fiverr', 'Fiverr', '#1dbf73'],
  ['linkedin', 'LinkedIn', '#0a66c2'],
  ['github', 'GitHub', '#181717'],
  ['facebook', 'Facebook', '#0866ff'],
  ['twitter', 'Twitter', '#000000'],
];

const Footer = () => {
  const { pathname } = useLocation();
  // Portfolio pages are shared on Upwork, so they get no profile links: just the logo and name, centred
  const plain = isPortfolioRoute(pathname);

  return (
    <footer className="site-footer">
      <div className={plain ? 'wrap site-footer-row site-footer-row--plain' : 'wrap site-footer-row'}>
        <div>
          <Link to="/" className="site-footer-logo" aria-label="Shahadat, home">
            <img src="/img/logo-dark.svg" alt="" width="197" height="46" loading="lazy" />
          </Link>
          <p>S M Shahadat Hossain, Bangladesh</p>
        </div>
        {!plain && (
          <ul className="social-links">
            {social.map(([key, name, color]) => (
              <li key={key}>
                <a href={LINKS[key]} {...externalProps}><ToolLogo name={key} color={color} />{name}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
};

export default Footer;
