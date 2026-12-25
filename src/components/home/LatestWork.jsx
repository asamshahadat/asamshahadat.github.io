import { Link } from 'react-router-dom';
import usePortfolioData from '../../data/usePortfolioData';
import LoadState from '../ui/LoadState';
import ProjectCard from '../ui/ProjectCard';

const COUNT = 20;

const LatestWork = () => {
  const { projects, status, retry } = usePortfolioData();

  return (
    <section className="section" aria-labelledby="latest-title">
      <div className="wrap">
        <div className="latest-head">
          <h2 className="section-title" id="latest-title">Latest work</h2>
          <p>The newest 20 projects. My own designs are marked, so you always know which ones were made for a client.</p>
        </div>
        <LoadState status={status} retry={retry} what="projects" />
        {status !== 'error' && (
          <ul className="project-grid">
            {status === 'loading'
              // Same size as the real cards, so the page does not jump when they arrive
              ? Array.from({ length: COUNT }, (_, index) => (
                <li className="project-card project-card--empty" key={index} aria-hidden="true"><div className="project-card-image" /></li>
              ))
              : projects.slice(0, COUNT).map((project) => <ProjectCard key={project.id} project={project} />)}
          </ul>
        )}
        <Link to="/portfolio" className="btn latest-all">View all projects</Link>
      </div>
    </section>
  );
};

export default LatestWork;
