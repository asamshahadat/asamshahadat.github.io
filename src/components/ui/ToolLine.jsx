const tools = ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'WordPress', 'React', 'Bootstrap', 'Tailwind CSS', 'Mantine'];

const ToolLine = () => (
  <ul className="tool-line" aria-label="Tools">
    {tools.map((tool) => <li key={tool}>{tool}</li>)}
  </ul>
);

export default ToolLine;
