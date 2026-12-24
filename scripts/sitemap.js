import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LIVE } from '../src/lib/launch.js';

/** The text of the sitemap for these addresses. */
export function sitemapText(urls) {
  if (urls.length > 50000) throw new Error('A sitemap may hold 50,000 addresses. Split it into several files.');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
}
export const isHidden = (html) => html.includes('<meta name="robots" content="noindex">');

/** After the build of the live site: writes sitemap.xml with every page that search engines may show, and robots.txt. */
export default function sitemap() {
  let site;
  return {
    name: 'sitemap',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site; },
      'astro:build:done': ({ dir, pages, logger }) => {
        if (!LIVE) return logger.info('not live yet, no sitemap');
        const urls = pages.map((p) => p.pathname).filter((path) => {
          const file = path === '404' || path === '404/' ? '404.html' : `${path}index.html`;
          return !isHidden(readFileSync(fileURLToPath(new URL(file, dir)), 'utf8'));
        }).map((path) => new URL(path, site).href).sort();
        writeFileSync(new URL('sitemap.xml', dir), sitemapText(urls));
        writeFileSync(new URL('robots.txt', dir), `User-agent: *\nDisallow: /api/\n\nSitemap: ${new URL('sitemap.xml', site).href}\n`);
        logger.info(`sitemap with ${urls.length} pages`);
      },
    },
  };
}
