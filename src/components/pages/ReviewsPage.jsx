import './pages.css';
import { useState } from 'react';
import { LINKS, externalProps } from '../../config';
import useData from '../../data/useData';
import usePageMeta from '../elements/usePageMeta';
import ContactBand from '../layouts/ContactBand';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import PageTop from '../layouts/PageTop';
import LoadState from '../ui/LoadState';

const ALL = 'All';
const filters = [ALL, 'Upwork', 'Fiverr'];

const ReviewsPage = () => {
  const { items, status, retry } = useData('reviews');
  const [filter, setFilter] = useState(ALL);
  const matching = (name) => items.filter((review) => name === ALL || review.source === name);

  usePageMeta({
    title: 'Client reviews',
    description: 'Every review from my Upwork and Fiverr profiles, copied word for word.',
    path: '/reviews',
  });

  return (
    <>
      <Header />
      <main>
        <PageTop title="Client reviews">
          <p>Every review from my Upwork and Fiverr profiles, copied word for word. Open the profile to check any of them.</p>
          <div className="page-top-actions">
            <a href={LINKS.upwork} className="btn btn--orange" {...externalProps}>See them on Upwork</a>
            <a href={LINKS.fiverr} className="btn btn--outline" {...externalProps}>See them on Fiverr</a>
          </div>
        </PageTop>

        <section className="section reviews-page" aria-label="Reviews">
          <div className="wrap">
            <LoadState status={status} retry={retry} what="reviews" />
            {status === 'ready' && (
              <>
                <div className="chip-row" role="group" aria-label="Show reviews from">
                  {filters.map((name) => (
                    <button type="button" className="chip" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                      {name} {matching(name).length}
                    </button>
                  ))}
                </div>
                {/* CSS columns: the reading order runs down each column, the same as in the page source */}
                <ul className="review-wall">
                  {matching(filter).map((review) => (
                    <li key={items.indexOf(review)}>
                      <figure>
                        <p className="review-rating"><span className="visually-hidden">Rating </span>{review.rating.toFixed(1)}</p>
                        {review.text
                          ? <blockquote>{review.text}</blockquote>
                          : <p className="review-empty">Rated {review.rating.toFixed(1)}, no written review</p>}
                        <figcaption>
                          {[review.name, review.country].filter(Boolean).join(', ')}
                          <br />
                          {review.source}, {review.year}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        <ContactBand />
      </main>
      <Footer />
    </>
  );
};

export default ReviewsPage;
