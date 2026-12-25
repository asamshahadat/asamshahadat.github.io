// One logo from public/img/logos.svg, in the current text colour
const ToolLogo = ({ name, className, color }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={color ? { color } : undefined} aria-hidden="true">
    <use href={`/img/logos.svg#${name}`} />
  </svg>
);

export default ToolLogo;
