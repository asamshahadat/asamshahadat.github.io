# shahadatdev.com

My portfolio site: React 18, React Router and plain CSS, built with Vite.

## Run and build

Needs Node 20.19 or newer.

```
npm install        once
npm start          work on the site, http://localhost:3000
npm run build      make the finished site in build/
npm run preview    look at the finished site, http://localhost:3000
```

The build loads the project list from the internet to write the sitemap and one HTML file per page and project. If the list cannot be loaded, the build stops with an error and nothing is published.

## Deploy

| Branch | Goes to |
|---|---|
| `cloudflare-production` | https://shahadatdev.com (Cloudflare Pages, build command `npm run build`, folder `build`) |
| `master` | https://asamshahadat.github.io (GitHub Pages, by `.github/workflows/github-deploy.yml`) |

Pushing to one of these branches publishes it. `build/` must never hold a `404.html`: Cloudflare would stop serving projects added after the last build. The GitHub workflow makes its own copy.

## Add content

**A client project** (large cards on the home page): add an entry to `public/data/client-work.json` and put the screenshot in `public/img/`. Screenshots are 1374 by 867px WebP. `background` and `color` are the card colours. Leave `review` empty to show only `rating`. Set `show` to `false` to hide a card.

**A review:** add an entry to `public/data/reviews.json`. The reviews page shows them in file order. `homeRank` 1 to 5 puts a review on the home page with the text from `homeText`; use `null` for all others.

**A portfolio project:** add it to `portfolio.json` in the repo [myPortfolioDataJson](https://github.com/asamshahadat/myPortfolioDataJson), with a new highest `id`, and put `1.png` and `thumb.webp` in its image folder. It appears on the site without a new build. The next build adds it to the sitemap and gives it its own link preview.

`project_type` decides the label: "Freelance" gives Client work, "Employment" gives In-house work, anything else gives My own design. In-house projects also need `company` (for example "VoidCoders"); it is shown on the card and the project page.

## Good to know

- `src/config.js` holds the addresses of the three data files, my contact details and profile links.
- `/portfolio` and `/portfolio/<id>` are shared on Upwork, so they must show no contact details except Upwork. The rule is `isPortfolioRoute()` in `src/data/routes.js`. `index.html` must stay free of contact details too, because it is served for new projects.
- Page titles and descriptions are in `src/data/pageMeta.js`.
