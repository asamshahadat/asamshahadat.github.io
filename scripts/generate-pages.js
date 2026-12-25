// After the build: writes an HTML file with its own title, description and share image for every page
// and project, for search engines and link previews. Both hosts serve "/about" from "about.html".
// Projects added later fall back to index.html, and the browser fills in their details.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, PERSON, PERSON_ID, fullMeta, projectMeta } from '../src/data/pageMeta.js';
import loadProjects from './load-projects.js';

const BUILD = fileURLToPath(new URL('../build', import.meta.url));
const template = readFileSync(join(BUILD, 'index.html'), 'utf8');

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) {
    throw new Error(`index.html has no match for ${pattern}`);
  }
  return html.replace(pattern, (match, before, after) => `${before}${escape(value)}${after}`);
};

const render = (page) => {
  const { title, description, url, image } = fullMeta(page);
  let html = template;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:image" content=")[^"]*(")/, image);
  if (page.image) {
    // The fixed size belongs to the default share image
    html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '');
  }
  if (page.path.startsWith(PAGES.portfolio.path)) {
    // These pages are shared on Upwork: no mention of other networks, not even in a tag name
    html = html.replace(/\s*<!-- X reads[^>]*-->\s*<meta name="twitter:card"[^>]*>/, '');
  }
  if (page.person) {
    const data = JSON.stringify(PERSON).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => `  <script type="application/ld+json" id="${PERSON_ID}">${data}</script>\n  </head>`);
  }
  return html;
};

const write = (file, html) => {
  const target = join(BUILD, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
};

const projects = await loadProjects();
write('about.html', render(PAGES.about));
write('reviews.html', render(PAGES.reviews));
// The folder portfolio/ exists too, so both spellings of the address need a file
write('portfolio.html', render(PAGES.portfolio));
write('portfolio/index.html', render(PAGES.portfolio));
projects.forEach((project) => write(`portfolio/${project.id}.html`, render(projectMeta(project))));
console.log(`pages: ${projects.length} projects and 3 pages written`);
