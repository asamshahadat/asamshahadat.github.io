import { Link } from 'react-router-dom';
import ToolLine from '../ui/ToolLine';
import CodeBoard from './CodeBoard';

const columns = [
  ['Build', ['WordPress theme development', 'WordPress plugin development', 'Gutenberg / FSE development', 'Elementor widget development', 'Site template development']],
  ['Front end', ['Front end development', 'Laravel website development', 'Microweber template development', 'AI-assisted development']],
  ['Fix', ['Bug fixing (HTML/CSS/JS/PHP)', 'Technical troubleshooting', 'Website migration']],
  ['Look after', ['WordPress technical support', 'WordPress site specialist']],
];

const Developer = () => (
  <section className="section section--mist" aria-labelledby="developer-title">
    <div className="wrap">
      <div className="developer-grid">
        <div>
          <h2 id="developer-title">WordPress sites you can run yourself</h2>
          <p className="developer-text">I'm Shahadat. I design and build sites for businesses of any size, then hand them over so you can change words and photos on your own.</p>
          <Link to="/about" className="btn">More about me</Link>
        </div>
        <CodeBoard />
      </div>
      <div className="skill-columns">
        {columns.map(([title, items]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
      <ToolLine />
    </div>
  </section>
);

export default Developer;
