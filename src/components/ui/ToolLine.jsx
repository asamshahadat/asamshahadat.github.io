import ToolLogo from './ToolLogo';

// [logo in logos.svg, name, brand colour]
const tools = [
  ['wordpress', 'WordPress', '#21759b'], ['gutenberg', 'Gutenberg'], ['elementor', 'Elementor', '#92003b'], ['woo', 'WooCommerce', '#873eff'],
  ['php', 'PHP', '#777bb4'], ['laravel', 'Laravel', '#ff2d20'], ['mysql', 'MySQL', '#4479a1'],
  ['html5', 'HTML', '#e34f26'], ['css', 'CSS', '#663399'], ['javascript', 'JavaScript', '#d6b400'], ['react', 'React', '#149eca'],
  ['tailwindcss', 'Tailwind CSS', '#06b6d4'], ['bootstrap', 'Bootstrap', '#7952b3'], ['mantine', 'Mantine', '#339af0'],
];

const ToolLine = () => (
  <ul className="tool-line" aria-label="Tools">
    {tools.map(([logo, name, color]) => <li key={logo}><ToolLogo name={logo} color={color} />{name}</li>)}
  </ul>
);

export default ToolLine;
