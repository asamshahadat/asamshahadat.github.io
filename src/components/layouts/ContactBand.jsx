import { Link } from 'react-router-dom';

const ContactBand = () => (
  <section className="section--lilac site-band" aria-labelledby="band-title">
    <div className="wrap">
      <h2 className="section-title" id="band-title">Have a site in mind?</h2>
      <Link to="/#contact" className="btn">Start a project</Link>
    </div>
  </section>
);

export default ContactBand;
