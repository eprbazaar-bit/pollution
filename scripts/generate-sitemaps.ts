import fs from 'node:fs';
import path from 'node:path';
import { SERVICES } from '../src/data/services.ts';
import { KNOWLEDGE_ARTICLES } from '../src/data/knowledgeHub.ts';
import { CATALOG_SERVICES, PILLARS } from '../src/data/catalog.ts';
import { STATE_LOCATIONS } from '../src/data/locations.ts';
import { KNOWLEDGE_AUDIENCES, KNOWLEDGE_TOPICS } from '../src/data/knowledgeCentre.ts';
import { ALL_DEPARTMENT_SERVICES } from '../src/data/eprWasteDept.ts';
import { ALL_STATE_AND_UT_BOARDS } from '../src/data/boardsDirectory.ts';
import { getIndexableGeoNodes, getIndexableLocationServices } from '../src/data/geoEngine.ts';
import { buildLocalizedPath, LOCALIZED_CORE_PATHS } from '../src/data/languages.ts';
import { SITE } from '../src/lib/site.ts';

const ORIGIN = SITE.baseUrl; // https://pollutionconsultants.in
const LAST_MOD = '2026-12-30';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderUrlset(paths: string[]): string {
  const uniquePaths = Array.from(new Set(paths));
  const urls = uniquePaths
    .map(
      (p) =>
        `  <url>\n    <loc>${escapeXml(`${ORIGIN}${p}`)}</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function renderSitemapIndex(files: string[]): string {
  const entries = files
    .map(
      (f) =>
        `  <sitemap>\n    <loc>${escapeXml(`${ORIGIN}/${f}`)}</loc>\n    <lastmod>${LAST_MOD}</lastmod>\n  </sitemap>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const langPaths = [
  '/faqs',
  '/languages',
  '/search-guides',
  ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'bn')),
  ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'hi')),
];

const boardPaths = [
  '/cpcb-spcb-wbpcb',
  '/cpcb-spcb-wbpcb/cpcb',
  ...ALL_STATE_AND_UT_BOARDS.map((b) => `/cpcb-spcb-wbpcb/${b.slug}`),
];

const knowledgePaths = [
  '/knowledge-centre',
  '/search-guides',
  ...KNOWLEDGE_AUDIENCES.map((a) => `/knowledge-centre/for/${a.slug}`),
  ...KNOWLEDGE_TOPICS.map((t) => `/knowledge-centre/${t.slug}`),
  ...KNOWLEDGE_ARTICLES.map((a) => `/knowledge-hub/${a.slug}`),
];

const locationPaths = [
  '/locations',
  ...getIndexableGeoNodes().map((n) => `/locations/${n.slug}`),
  ...getIndexableLocationServices().map((ls) => ls.urlPath),
];

const allPaths = [
  '/',
  '/about',
  '/faqs',
  '/languages',
  '/search-guides',
  ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'bn')),
  ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'hi')),
  ...PILLARS.map((p) => p.basePath),
  ...CATALOG_SERVICES.map((s) => `/${s.pillarId}/${s.slug}`),
  ...ALL_DEPARTMENT_SERVICES.map((d) => d.urlPath),
  '/cpcb-spcb-wbpcb',
  '/cpcb-spcb-wbpcb/cpcb',
  ...ALL_STATE_AND_UT_BOARDS.map((b) => `/cpcb-spcb-wbpcb/${b.slug}`),
  '/industries',
  '/locations',
  ...getIndexableGeoNodes().map((n) => `/locations/${n.slug}`),
  ...STATE_LOCATIONS.map((l) => `/locations/${l.slug}`),
  ...getIndexableLocationServices().map((ls) => ls.urlPath),
  '/knowledge-centre',
  ...KNOWLEDGE_AUDIENCES.map((a) => `/knowledge-centre/for/${a.slug}`),
  ...KNOWLEDGE_TOPICS.map((t) => `/knowledge-centre/${t.slug}`),
  ...KNOWLEDGE_ARTICLES.map((a) => `/knowledge-hub/${a.slug}`),
  '/ecosystem',
  '/services',
  ...SERVICES.map((s) => `/services/${s.slug}`),
  '/contact',
  '/privacy',
  '/terms',
];

const outputs: Record<string, string> = {
  'sitemap.xml': renderUrlset(allPaths),
  'sitemap-locations.xml': renderUrlset(locationPaths),
  'sitemap-boards.xml': renderUrlset(boardPaths),
  'sitemap-knowledge.xml': renderUrlset(knowledgePaths),
  'sitemap-languages.xml': renderUrlset(langPaths),
  'sitemap-index.xml': renderSitemapIndex([
    'sitemap.xml',
    'sitemap-locations.xml',
    'sitemap-boards.xml',
    'sitemap-knowledge.xml',
    'sitemap-languages.xml',
  ]),
  'robots.txt': `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /data/\n\nSitemap: ${ORIGIN}/sitemap-index.xml\nSitemap: ${ORIGIN}/sitemap.xml\n`,
};

for (const [name, content] of Object.entries(outputs)) {
  fs.writeFileSync(path.join(PUBLIC_DIR, name), content, 'utf8');
}

console.log(
  `Generated static sitemaps in public/ (${new Set(allPaths).size} unique URLs in sitemap.xml, origin=${ORIGIN})`
);
