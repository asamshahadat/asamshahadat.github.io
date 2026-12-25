// The portfolio projects for the build. Without them the build must stop: a site with an empty
// project list would replace a good one.
import { DATA_URLS } from '../src/config.js';

const PLACEHOLDER_ID = 1;

const loadProjects = async () => {
  const problems = [];
  for (const url of DATA_URLS.portfolio) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      const projects = response.ok ? await response.json() : [];
      if (Array.isArray(projects) && projects.length > 0) {
        return projects.filter((project) => project.id !== PLACEHOLDER_ID);
      }
      problems.push(`${url}: status ${response.status}, no projects`);
    } catch (error) {
      problems.push(`${url}: ${error.message}`);
    }
  }
  console.error(`\nBUILD STOPPED: the portfolio projects could not be loaded.\n  ${problems.join('\n  ')}\nNothing was published. Check the addresses in src/config.js and try again.\n`);
  process.exit(1);
};

export default loadProjects;
