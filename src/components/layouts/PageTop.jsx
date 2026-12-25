import CursorShape from '../ui/CursorShape';

// The indigo top that every page except home starts with. children go under the title.
const PageTop = ({ title, photo, small, children }) => (
  <section className={`section--indigo page-top${photo ? ' page-top--photo' : ''}${small ? ' page-top--small' : ''}`}>
    <CursorShape className="page-top-shape" />
    <div className="wrap">
      <div className="page-top-text">
        <h1>{title}</h1>
        {children}
      </div>
      {photo}
    </div>
  </section>
);

export default PageTop;
