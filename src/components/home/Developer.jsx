import { Link } from 'react-router-dom';
import CodeBoard from './CodeBoard';

const columns = [
  ['Build', ['WordPress theme development', 'WordPress plugin development', 'Gutenberg / FSE development', 'Elementor widget development', 'Site template development']],
  ['Front end', ['Front end development', 'Laravel website development', 'Microweber template development', 'AI-assisted development']],
  ['Fix', ['Bug fixing (HTML/CSS/JS/PHP)', 'Technical troubleshooting', 'Website migration']],
  ['Look after', ['WordPress technical support', 'WordPress site specialist']],
];

export const tools = ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'WordPress', 'React', 'Bootstrap', 'Tailwind CSS', 'Mantine'];

const Developer = () => (
  <section className="section section--mist" aria-labelledby="developer-title">
    <div className="wrap">
      <div className="developer-grid">
        <div>
          <h2 id="developer-title">WordPress &amp; <span className="nowrap">Front-End</span> Developer</h2>
          <p className="developer-since">Writing code since 2011 - professionally since 2018.</p>
          <p className="developer-text">WordPress &amp; Front-End Developer with 8+ years of web development experience, specializing in modern WordPress development, Gutenberg/FSE, website migrations, responsive front-end development, and technical troubleshooting.</p>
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
      <ul className="tool-line" aria-label="What I work with">
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
    </div>
  </section>
);

export default Developer;
