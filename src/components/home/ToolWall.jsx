import { useEffect, useState } from 'react';
import { CURSOR_PATH } from '../ui/CursorShape';
import ToolLogo from '../ui/ToolLogo';

// [logo file, name, look, brand colour]. The slot is where the Elementor tile lands.
const SLOT = 'slot';
const tiles = [
  ['wordpress', 'WordPress', 'white', '#21759b'], ['gutenberg', 'Gutenberg'], ['claude', 'Claude', 'white', '#d97757'], ['php', 'PHP', 'violet'], ['visualstudiocode', 'VS Code', 'white', '#007acc'],
  [SLOT], ['woo', 'WooCommerce', 'violet'], ['css', 'CSS'], ['mantine', 'Mantine'], ['javascript', 'JavaScript'],
  ['googlegemini', 'Gemini', 'white', '#3f6fe0'], ['openai', 'ChatGPT', 'lilac'], ['git', 'Git'], ['mysql', 'MySQL'], ['tailwindcss', 'Tailwind', 'lilac'],
  ['html5', 'HTML', 'orange'], ['github', 'GitHub'], ['bootstrap', 'Bootstrap'], ['cloudflare', 'Cloudflare'], ['laravel', 'Laravel', 'orange'],
  ['react', 'React'], ['vite', 'Vite', 'violet'], ['npm', 'npm'], ['yoast', 'Yoast SEO'], ['jquery', 'jQuery'],
];

const DROP_DELAY = 900;
// The drop plays once per visit, not every time someone comes back to the home page
let hasDropped = false;

const Tile = ({ logo, name, look = 'plain', color }) => (
  <div className={`tile tile--${look}`}>
    <ToolLogo name={logo} color={color} />
    <span>{name}</span>
  </div>
);

const ToolWall = () => {
  const [phase, setPhase] = useState(hasDropped ? 'done' : 'held');

  useEffect(() => {
    if (hasDropped) {
      return undefined;
    }
    let timer;
    const start = () => {
      timer = setTimeout(() => {
        hasDropped = true;
        setPhase('dropping');
      }, DROP_DELAY);
    };
    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, { once: true });
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, []);

  return (
    <div className="wall" aria-hidden="true">
      {tiles.map(([logo, name, look, color]) => (logo === SLOT ? (
        <div className={`slot is-${phase}`} key={logo}>
          <Tile logo="elementor" name="Elementor" look="white" color="#92003b" />
          <svg className="slot-cursor" viewBox="0 0 24 30"><path d={CURSOR_PATH} /></svg>
        </div>
      ) : (
        <Tile key={logo} logo={logo} name={name} look={look} color={color} />
      )))}
    </div>
  );
};

export default ToolWall;
