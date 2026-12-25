import './pages.css';
import { Link } from 'react-router-dom';
import { RESUME, externalProps } from '../../config';
import usePageMeta from '../elements/usePageMeta';
import ContactBand from '../layouts/ContactBand';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import PageTop from '../layouts/PageTop';
import ToolLine from '../ui/ToolLine';

const jobs = [
  ['Apr 2024 – Aug 2026', 'Incsub / CampusPress', 'Site Specialist, then Site & Support Specialist'],
  ['Apr 2023 – Apr 2024', 'UI Barn', 'Technical Lead'],
  ['Feb 2021 – Apr 2023', 'Luminous Labs', 'Software Engineer'],
  ['Sep 2018 – Jan 2021', 'VoidCoders', 'Software Engineer'],
  ['2011 – 2018', 'Self-taught', 'Personal projects'],
];

const studies = [
  ['BSc in Computer Science and Engineering (CSE)', "The People's University of Bangladesh (PUB)"],
  ['Diploma Engineering in Computer Technology', 'Ahsanullah Institute of Technical and Vocational Education and Training (AITVET)'],
  ['Secondary School Certificate (SSC)', 'Shahid Nagar M.A. Jalil High School'],
];

const photo = (
  <picture>
    <source media="(max-width: 639px)" srcSet="/img/shahadat-560.webp" width="560" height="526" />
    <img className="page-top-photo" src="/img/shahadat.webp" alt="Shahadat, arms folded" width="1190" height="1117" fetchPriority="high" />
  </picture>
);

const AboutPage = () => {
  usePageMeta({
    title: 'About',
    description: 'My journey with code started in 2011. In 2018, that curiosity became my profession. Where I worked, what I studied and what I work with.',
    path: '/about',
    person: true,
  });

  return (
    <>
      <Header />
      <main>
        <PageTop title="Who am I?" photo={photo}>
          <p>My journey with code started in 2011, when I was in class 9 - tinkering with small personal projects out of pure curiosity. In 2018, that curiosity became my profession.</p>
          <div className="page-top-actions">
            <Link to="/#contact" className="btn btn--orange">Start a project</Link>
            <a href={RESUME} className="btn btn--outline" {...externalProps}>Download resume</a>
          </div>
        </PageTop>

        <section className="section about-text" aria-label="About me">
          <div className="wrap">
            <p>I'm a WordPress and Front-End Developer with 8+ years of experience building and maintaining websites. Most recently, I worked remotely with Incsub/CampusPress as a Site Specialist and later as a Site &amp; Support Specialist, working on WordPress development, Gutenberg/FSE, website migrations, troubleshooting, and technical support.</p>
            <p>I enjoy solving complex website problems, building responsive interfaces, and using modern tools-including AI-assisted workflows-to make development faster and more efficient.</p>
          </div>
        </section>

        <section className="section section--mist" aria-labelledby="jobs-title">
          <div className="wrap">
            <h2 className="section-title" id="jobs-title">Where I worked</h2>
            <ol className="jobs">
              {jobs.map(([dates, company, role]) => (
                <li key={company}>
                  <p>{dates}</p>
                  <h3>{company}</h3>
                  <p>{role}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="studies-title">
          <div className="wrap">
            <h2 className="section-title" id="studies-title">What I studied</h2>
            <ul className="studies">
              {studies.map(([degree, school]) => (
                <li key={degree}>
                  <h3>{degree}</h3>
                  <p>{school}</p>
                </li>
              ))}
            </ul>
            <h2 className="section-title about-tools">What I work with</h2>
            <ToolLine />
          </div>
        </section>

        <ContactBand />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
