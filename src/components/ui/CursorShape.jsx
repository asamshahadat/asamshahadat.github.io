// The site's one decoration: a large flat mouse cursor, cropped by its section
export const CURSOR_PATH = 'M2 1l19 17h-10l6 10-4 2-6-11-5 6z';

const CursorShape = ({ className = '' }) => (
  <svg className={`cursor-shape ${className}`} viewBox="0 0 24 30" aria-hidden="true">
    <path d={CURSOR_PATH} />
  </svg>
);

export default CursorShape;
