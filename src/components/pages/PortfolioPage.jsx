import './pages.css';
import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getIndustries, projectKind } from '../../data/projects';
import usePortfolioData from '../../data/usePortfolioData';
import { PAGES } from '../../data/pageMeta';
import usePageMeta from '../../data/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';
import PageTop from '../layouts/PageTop';
import LoadState from '../ui/LoadState';
import Pagination from '../ui/Pagination';
import ProjectCard from '../ui/ProjectCard';

const PAGE_SIZE = 15;

// [value in the address and from projectKind, tab text]
const tabs = [
  ['', 'All'],
  ['client', 'Client work'],
  ['in-house', 'In-house work'],
  ['own', 'My own designs'],
];

const industriesOf = (projects) => (
  [...new Set(projects.flatMap(getIndustries))].sort((a, b) => a.localeCompare(b))
);

const PortfolioPage = () => {
  const { projects, status, retry } = usePortfolioData();
  // The choice lives in the address (?type=client&industry=...&page=2), so back and shared links work
  const [params, setParams] = useSearchParams();
  const [type] = tabs.find(([value]) => value === params.get('type')) || tabs[0];
  const industry = params.get('industry') || '';
  const list = useRef(null);

  usePageMeta(PAGES.portfolio);

  const inTab = (kind) => projects.filter((project) => !kind || projectKind(project) === kind);
  const tabProjects = inTab(type);
  const industries = industriesOf(tabProjects);
  const matching = tabProjects.filter((project) => !industry || getIndustries(project).includes(industry));

  const pageCount = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const page = Math.min(pageCount, Math.max(1, Number.parseInt(params.get('page'), 10) || 1));
  const start = (page - 1) * PAGE_SIZE;

  const toParams = (values) => new URLSearchParams(Object.entries(values).filter(([, value]) => value));

  // A new tab or industry starts at page 1 again
  const choose = (next) => setParams(toParams(next), { state: { keepScroll: true } });

  // An industry the new tab does not have would give an empty page, so it is dropped
  const chooseTab = (value) => {
    choose({ type: value, industry: industriesOf(inTab(value)).includes(industry) ? industry : '' });
  };

  return (
    <>
      <Header />
      <main>
        <PageTop title="Work">
          <p>Client work, in-house work and my own designs are kept apart, so you always know which is which.</p>
        </PageTop>

        <section className="section portfolio-page" ref={list} aria-labelledby="projects-title">
          <div className="wrap">
            <h2 className="visually-hidden" id="projects-title">Projects</h2>
            <LoadState status={status} retry={retry} what="projects" />
            {status === 'ready' && (
              <>
                <div className="tab-row" role="group" aria-label="Show">
                  {tabs.map(([value, text]) => (
                    <button type="button" key={text} aria-pressed={value === type} onClick={() => chooseTab(value)}>{text}</button>
                  ))}
                </div>
                {type === 'in-house' && (
                  <p className="tab-note">Templates I coded on my own as VoidCoders' in-house developer (2018–2021). Their UI designer made the designs, and VoidCoders sells them on ThemeForest.</p>
                )}
                <div className="chip-row" role="group" aria-label="Industry">
                  <button type="button" className="chip" aria-pressed={!industry} onClick={() => choose({ type })}>All industries</button>
                  {industries.map((name) => (
                    <button type="button" className="chip" key={name} aria-pressed={industry === name} onClick={() => choose({ type, industry: name })}>{name}</button>
                  ))}
                </div>
                {matching.length > 0 ? (
                  <ul className="project-grid project-grid--three">
                    {matching.slice(start, start + PAGE_SIZE).map((project) => <ProjectCard key={project.id} project={project} />)}
                  </ul>
                ) : (
                  <p>No projects here yet. Try another industry.</p>
                )}
                <Pagination
                  current={page}
                  total={pageCount}
                  linkTo={(number) => ({ pathname: '/portfolio', search: toParams({ type, industry, page: number > 1 && number }).toString() })}
                  onChange={() => list.current.scrollIntoView()}
                />
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PortfolioPage;
