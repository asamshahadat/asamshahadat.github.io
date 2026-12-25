import './pages.css';
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { externalProps } from '../../config';
import { getIndustries, projectKind, projectLabel } from '../../data/projects';
import usePortfolioData from '../../data/usePortfolioData';
import { projectMeta } from '../../data/pageMeta';
import usePageMeta from '../../data/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import PageTop from '../layouts/PageTop';
import LoadState from '../ui/LoadState';
import NotFoundPage from './NotFoundPage';

// "57" is an id; "57abc", "057" and "5.7" are not
const WHOLE_NUMBER = /^[1-9]\d*$/;

const BackLink = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Coming from the list: go back to it, with its filters and scroll position
  const goBack = (event) => {
    if (state?.fromList && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      navigate(-1);
    }
  };

  return <Link to="/portfolio" className="text-link" onClick={goBack}>Back to all work</Link>;
};

const ProjectPage = ({ id }) => {
  const { projects, status, retry } = usePortfolioData();
  const project = projects.find((item) => item.id === Number(id));

  if (status === 'ready' && !project) {
    return <NotFoundPage />;
  }
  return <ProjectView id={id} project={project} status={status} retry={retry} />;
};

const ProjectView = ({ id, project, status, retry }) => {
  usePageMeta(project ? projectMeta(project) : { title: 'Work', path: `/portfolio/${id}` });
  const images = project?.images || [];

  return (
    <>
      <Header />
      <main>
        <PageTop title={project ? project.title : 'Work'} small>
          {status === 'loading' && <div className="project-loading" />}
          {project && (
            <>
              <p className="project-facts">{[projectLabel(project), ...getIndustries(project)].join(', ')}</p>
              {project.description && <p>{project.description}</p>}
              {projectKind(project) === 'in-house' && project.company && (
                <p>I coded this template on my own as an in-house developer at {project.company}. The design is by their UI designer.</p>
              )}
            </>
          )}
          <div className="page-top-actions project-actions">
            {project?.link && <a href={project.link} className="btn btn--orange" {...externalProps}>{project.link.includes('themeforest.net') ? 'View on ThemeForest' : 'View live site'}</a>}
            <BackLink />
          </div>
        </PageTop>
        <section className="section section--mist project-page" aria-label="Screenshots">
          <div className="wrap">
            <LoadState status={status} retry={retry} what="project" />
            <div className={images.length > 1 ? 'project-images project-images--many' : 'project-images'}>
              {images.map((image, index) => (
                <img key={image} src={image} alt={`${project.title}, screenshot ${index + 1}`} width="900" height="2000" loading={index ? 'lazy' : 'eager'} decoding="async" />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

const PortfolioDetailPage = () => {
  const { id } = useParams();
  return WHOLE_NUMBER.test(id) ? <ProjectPage id={id} /> : <NotFoundPage />;
};

export default PortfolioDetailPage;
