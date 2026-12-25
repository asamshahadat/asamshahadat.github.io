import './hero.css';
import { Link } from 'react-router-dom';
import CursorShape from '../ui/CursorShape';
import ToolLogo from '../ui/ToolLogo';
import ToolWall from './ToolWall';

const phoneLogos = ['wordpress', 'elementor', 'woo', 'php', 'claude'];

const Hero = () => (
  <section className="hero section--indigo" aria-labelledby="hero-title">
    <CursorShape className="hero-shape" />
    <div className="wrap hero-grid">
      <div className="hero-text">
        <h1 id="hero-title">WordPress &amp; <span className="nowrap">Front-End</span> Developer</h1>
        <p className="hero-since">Writing code since 2011 - professionally since 2018.</p>
        <p className="hero-lead">WordPress &amp; Front-End Developer with 8+ years of web development experience, specializing in modern WordPress development, Gutenberg/FSE, website migrations, responsive front-end development, and technical troubleshooting.</p>
        <div className="hero-actions">
          <Link to="/#contact" className="btn btn--orange">Start a project</Link>
          <Link to="/#work" className="btn btn--outline">See my work</Link>
        </div>
        <p className="hero-note">Tell me what you need. I look at it and send you a price and a date.</p>
      </div>
      <div className="hero-visual">
        <ToolWall />
        <picture>
          <source media="(max-width: 639px)" srcSet="/img/shahadat-560.webp" width="560" height="526" />
          <img className="hero-photo" src="/img/shahadat.webp" alt="Shahadat, arms folded" width="1190" height="1117" fetchPriority="high" />
        </picture>
      </div>
    </div>
    <div className="hero-strip" aria-hidden="true">
      <div className="wrap hero-strip-row">
        {phoneLogos.map((name) => <ToolLogo key={name} name={name} />)}
      </div>
    </div>
  </section>
);

export default Hero;
