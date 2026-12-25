import { Link } from 'react-router-dom';
import CursorShape from '../ui/CursorShape';

export const DESIGN_INTRO = 'I already have a design.';

const services = [
  { title: 'A new WordPress site', text: 'Designed and built from zero, ready for phones.', need: 'A new site' },
  { title: 'My design into WordPress', text: 'Figma, HTML or an AI-made page, turned into a site you can edit.', need: 'A new site', intro: DESIGN_INTRO },
  { title: 'A redesign or a move', text: 'New look or new host, with your old links still working.', need: 'A redesign' },
  { title: 'Something is broken', text: 'Bugs, hacked sites, updates and slow pages.', need: 'A fix' },
];

const Services = ({ onAsk }) => (
  <section className="section section--indigo" id="services" aria-labelledby="services-title">
    <CursorShape className="services-shape" />
    <div className="wrap">
      <h2 className="section-title" id="services-title">What do you need?</h2>
      <ul className="services-list">
        {services.map((service) => (
          <li key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <Link to="/#contact" className="btn btn--outline" onClick={() => onAsk(service)}>
              Ask for a price<span className="visually-hidden">: {service.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
