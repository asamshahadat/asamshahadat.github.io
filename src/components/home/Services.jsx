import { Link } from 'react-router-dom';
import CursorShape from '../ui/CursorShape';

// need: the option picked in the contact form. intro: the first line put in its message.
const services = [
  { title: 'A new WordPress site', text: 'Designed and built from zero, ready for phones.', need: 'A new site' },
  { title: 'My AI site into WordPress', text: 'Made with Lovable, Bolt, v0 or Claude, turned into a site you can edit.', need: 'A new site', intro: 'I have a site made with AI.' },
  { title: 'My design into WordPress', text: 'Figma, XD or HTML, built with Elementor or Gutenberg.', need: 'A new site', intro: 'I already have a design.' },
  { title: 'A redesign or a move', text: 'A new look, or a move from Wix, Squarespace, Shopify or Webflow, with your old links still working.', need: 'A redesign' },
  { title: 'Something is broken', text: 'Critical errors, slow pages, and Elementor, WooCommerce, CSS or JavaScript bugs.', need: 'A fix' },
  { title: 'My site was hacked', text: 'Malware removed and the site made secure again.', need: 'A fix', intro: 'My site was hacked.' },
  { title: 'Monthly care', text: 'Updates, backups and security, looked after every month.', need: 'Monthly care' },
];

export const INTROS = services.map((service) => service.intro).filter(Boolean);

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
