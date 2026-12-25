// Who a project was made for, read from its project_type. Also the ?type= value on the portfolio page.
export const projectKind = ({ project_type: type = '' }) => {
  if (type.includes('Freelance')) return 'client';
  if (type.includes('Employment')) return 'in-house';
  return 'own';
};

export const projectLabel = (project) => {
  const kind = projectKind(project);
  if (kind === 'client') return 'Client work';
  if (kind === 'own') return 'My own design';
  return project.company ? `In-house at ${project.company}` : 'In-house work';
};

// Some images sit directly in images/, so their thumbnail carries the image's own name
export const thumb = (url) => (/\/images\/[^/]+$/.test(url)
  ? url.replace(/\.\w+$/, '-thumb.webp')
  : url.replace(/[^/]+$/, 'thumb.webp'));

// A project can belong to several industries; `industry` alone is the usual case
export const getIndustries = (project) => project.industries || (project.industry ? [project.industry] : []);
