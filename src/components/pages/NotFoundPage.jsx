import { Link, useLocation } from 'react-router-dom';
import usePageMeta from '../elements/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import PageTop from '../layouts/PageTop';

const NotFoundPage = () => {
  const { pathname } = useLocation();
  usePageMeta({ title: 'Page not found', path: pathname, noindex: true });

  return (
    <>
      <Header />
      <main>
        <PageTop title="Page not found">
          <p>There is nothing at this address.</p>
          <div className="page-top-actions">
            <Link to="/portfolio" className="btn btn--orange">Work</Link>
            <Link to="/" className="btn btn--outline">Home</Link>
          </div>
        </PageTop>
      </main>
      <Footer />
    </>
  );
};

export default NotFoundPage;
