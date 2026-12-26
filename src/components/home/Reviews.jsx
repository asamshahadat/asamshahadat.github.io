import { Link } from 'react-router-dom';
import useData from '../../data/useData';
import LoadState from '../ui/LoadState';
import ToolLogo from '../ui/ToolLogo';

// Fiverr reviewers go by a user name, so their country is shown too. Upwork ones are named businesses.
const credit = ({ name, country, source }) => (
  [name, source === 'Fiverr' && country, `on ${source}`].filter(Boolean).join(', ')
);

const Reviews = () => {
  const { items, status, retry } = useData('reviews');
  const ranked = items.filter((review) => review.homeRank).sort((a, b) => a.homeRank - b.homeRank);

  return (
    <section className="section section--mist" aria-labelledby="reviews-title">
      <div className="wrap reviews-grid">
        <div>
          <h2 className="section-title" id="reviews-title">What clients say</h2>
          <p className="reviews-intro">Copied word for word from my Upwork and Fiverr profiles.</p>
          <Link to="/reviews" className="btn">Read all reviews</Link>
        </div>
        <div className="reviews-list">
          <LoadState status={status} retry={retry} what="reviews" />
          {ranked.map((review) => (
            <figure key={review.homeRank}>
              <blockquote>“{review.homeText}”</blockquote>
              <figcaption>
                <span className={`review-source review-source--${review.source.toLowerCase()}`}><ToolLogo name={review.source.toLowerCase()} /></span>
                {credit(review)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
