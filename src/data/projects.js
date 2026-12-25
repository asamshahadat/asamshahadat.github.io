// Who a project was made for, read from its project_type
export const projectLabel = ({ project_type: type = '' }) => {
  if (type.includes('Freelance')) return 'Client work';
  if (type.includes('Employment')) return 'Team project';
  return 'My own design';
};

// Some images sit directly in images/, so their thumbnail carries the image's own name
export const thumb = (url) => (/\/images\/[^/]+$/.test(url)
  ? url.replace(/\.\w+$/, '-thumb.webp')
  : url.replace(/[^/]+$/, 'thumb.webp'));

// A project can belong to several industries; `industry` alone is the usual case
export const getIndustries = (project) => project.industries || (project.industry ? [project.industry] : []);
