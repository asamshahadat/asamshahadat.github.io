import usePageMeta from '../elements/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import LoadState from '../ui/LoadState';
import ProjectCard from '../ui/ProjectCard';
import usePortfolioData from '../../data/usePortfolioData';

// Plain list for now. The tabs, filters and "Show more" come in stage 4.
const PortfolioPage = () => {
  const { projects, status, retry } = usePortfolioData();
  usePageMeta({ title: 'Portfolio', path: '/portfolio' });

  return (
    <>
      <Header />
      <main>
        <section className="section section--indigo" style={{ paddingTop: 150 }}>
          <div className="wrap"><h1 className="section-title">Work</h1></div>
        </section>
        <section className="section">
          <div className="wrap">
            <LoadState status={status} retry={retry} what="projects" />
            <ul className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PortfolioPage;
