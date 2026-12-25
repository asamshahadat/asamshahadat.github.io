import { Link } from 'react-router-dom';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';

// Stand-in for /about, /reviews and the 404 page until stage 4
const ComingPage = () => (
  <>
    <Header />
    <main>
      <section className="section section--indigo" style={{ paddingTop: 150 }}>
        <div className="wrap" style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
          <h1 className="section-title">This page comes in stage 4</h1>
          <Link to="/" className="btn btn--orange">Home</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default ComingPage;
