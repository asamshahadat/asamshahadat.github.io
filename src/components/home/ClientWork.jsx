import { Link } from 'react-router-dom';
import { externalProps } from '../../config';
import useData from '../../data/useData';
import LoadState from '../ui/LoadState';

const ClientWork = () => {
  const { items, status, retry } = useData('clientWork');

  return (
    <section className="section client-work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 className="section-title" id="work-title">Some of my client work</h2>
        <LoadState status={status} retry={retry} what="client work" />
        {items.filter((item) => item.show !== false).map((item) => (
          <article className="client-card" key={item.url} style={{ '--card': item.background, '--card-text': item.color }}>
            <div className="client-card-image">
              <img src={item.image} alt={`Home page of ${item.name}`} width="1374" height="867" loading="lazy" decoding="async" />
            </div>
            <div className="client-card-text">
              <h3>{item.name}</h3>
              <p>{item.about}</p>
              <p className="client-card-work">{item.work}</p>
              <div className="client-card-review">
                {item.review && <blockquote>“{item.review}”</blockquote>}
                <p>{item.rating}</p>
              </div>
              <a href={item.url} className="text-link" {...externalProps}>
                Visit the live site<span className="visually-hidden"> of {item.name}</span>
              </a>
            </div>
          </article>
        ))}
        <Link to="/portfolio?type=client" className="btn btn--more">See more client work</Link>
      </div>
    </section>
  );
};

export default ClientWork;
