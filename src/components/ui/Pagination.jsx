import { Link } from 'react-router-dom';

// First, last and the pages around the current one, with a gap where numbers are left out: 1 ... 4 5 6 ... 12
const pageItems = (current, total) => {
  const pages = [1, current - 1, current, current + 1, total]
    .filter((page, index, all) => page >= 1 && page <= total && all.indexOf(page) === index)
    .sort((a, b) => a - b);
  return pages.flatMap((page, index) => (page - (pages[index - 1] ?? page) > 1 ? [`gap-${page}`, page] : [page]));
};

const Arrow = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

// linkTo(page) gives the address of a page; onChange runs after a click
const Pagination = ({ current, total, linkTo, onChange }) => {
  if (total < 2) {
    return null;
  }
  const link = (page, props) => (
    <Link to={linkTo(page)} state={{ keepScroll: true }} onClick={onChange} {...props} />
  );

  return (
    <nav className="pagination" aria-label="Project pages">
      {current > 1 && link(current - 1, { className: 'page-link', 'aria-label': 'Previous page', children: <Arrow d="M15 5l-7 7 7 7" /> })}
      {pageItems(current, total).map((page) => {
        if (typeof page === 'string') {
          return <span key={page} aria-hidden="true">...</span>;
        }
        const near = page !== current && page !== 1 && page !== total;
        return (
          <Link
            key={page}
            to={linkTo(page)}
            state={{ keepScroll: true }}
            onClick={onChange}
            className={near ? 'page-link page-link--near' : 'page-link'}
            aria-label={`Page ${page}`}
            aria-current={page === current ? 'page' : undefined}
          >
            {page}
          </Link>
        );
      })}
      {current < total && link(current + 1, { className: 'page-link', 'aria-label': 'Next page', children: <Arrow d="M9 5l7 7-7 7" /> })}
    </nav>
  );
};

export default Pagination;
