// Every outside address the site uses, in one place.

// The three data files. Each list is tried in order, so a second address is a backup.
export const DATA_URLS = {
  portfolio: [
    'https://asamshahadat.github.io/myPortfolioDataJson/portfolio.json',
    'https://raw.githubusercontent.com/asamshahadat/myPortfolioDataJson/main/portfolio.json',
  ],
  clientWork: ['/data/client-work.json'],
  reviews: ['/data/reviews.json'],
};

export const EMAIL = 'asamshahadat@gmail.com';
export const WHATSAPP_NUMBER = '8801812885833';

export const LINKS = {
  upwork: 'https://www.upwork.com/freelancers/shahadatdev',
  fiverr: 'https://www.fiverr.com/crazecoder',
  linkedin: 'https://www.linkedin.com/in/asamshahadat/',
  github: 'https://github.com/asamshahadat',
};

export const externalProps = { target: '_blank', rel: 'noopener noreferrer' };
