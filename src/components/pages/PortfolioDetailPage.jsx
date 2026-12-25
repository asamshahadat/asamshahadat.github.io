import { Link, useParams } from 'react-router-dom';
import { externalProps } from '../../config';
import { projectLabel } from '../../data/projects';
import usePortfolioData from '../../data/usePortfolioData';
import usePageMeta from '../elements/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import LoadState from '../ui/LoadState';

// Plain version for now. The new look and the 404 page come in stage 4.
const PortfolioDetailPage = () => {
  const { id } = useParams();
  const { projects, status, retry } = usePortfolioData();
  const project = projects.find((item) => String(item.id) === id);
  usePageMeta(project
    ? { title: project.title, description: project.description || undefined, path: `/portfolio/${project.id}` }
    : { title: 'Portfolio', path: '/portfolio' });

  return (
    <>
      <Header />
      <main>
        <section className="section section--indigo" style={{ paddingTop: 150 }}>
          <div className="wrap">
            <h1 className="section-title">{project ? project.title : 'Work'}</h1>
            {project && <p>{projectLabel(project)}, {project.industry}</p>}
          </div>
        </section>
        <section className="section">
          <div className="wrap" style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
            <LoadState status={status} retry={retry} what="project" />
            {status === 'ready' && !project && <p>This project does not exist.</p>}
            {project && (
              <>
                <p>{project.description}</p>
                {project.link && <a className="btn" href={project.link} {...externalProps}>View live site</a>}
                {project.images?.map((image) => <img key={image} src={image} alt={`Screenshot of ${project.title}`} loading="lazy" />)}
              </>
            )}
            <Link to="/portfolio" className="text-link">Back to all work</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PortfolioDetailPage;
