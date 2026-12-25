// Before the build: writes public/sitemap.xml with all pages and projects
import { writeFileSync } from 'node:fs';
import { PAGES, SITE_URL } from '../src/data/pageMeta.js';
import loadProjects from './load-projects.js';

const projects = await loadProjects();
const paths = [
  ...Object.values(PAGES).map((page) => page.path),
  ...projects.map((project) => `/portfolio/${project.id}`),
];

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`sitemap: ${paths.length} addresses`);
