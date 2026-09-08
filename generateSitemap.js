const fs = require('fs');
const path = require('path');

const routes = [
  '/',
  '/best-beach-resort',
  '/best-resort',
  '/best-resort-near-nagaon-beach',
  '/resort-in-alibaug',
  '/best-villa-in-alibaug',
  '/resorts-in-alibaug-near-beach',
  // Add more routes here
];

const generateSitemap = () => {
  const sitemapItems = routes
    .map(route => ({
      loc: `https://seasightresort.com${route}`,
      lastmod: new Date().toISOString().slice(0, 10),
      changefreq: 'weekly',
      priority: 0.8
    }))
    .map(item => {
      return `
        <url>
          <loc>${item.loc}</loc>
          <lastmod>${item.lastmod}</lastmod>
          <changefreq>${item.changefreq}</changefreq>
          <priority>${item.priority}</priority>
        </url>`;
    })
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${sitemapItems}
  </urlset>`;

  fs.writeFileSync(path.resolve(__dirname, './public/sitemap.xml'), sitemap);
};

generateSitemap();