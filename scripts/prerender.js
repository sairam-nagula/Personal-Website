// Renders each page to static HTML after `vite build`, so content shows up
// instantly (fast mobile scores) and Google can read every word.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'build');
const ssrDir = path.join(root, 'build-ssr');
const SITE = 'https://sairamnagula.com';

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
let template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

// Inline the (small) stylesheet to save a render-blocking request on mobile.
template = template.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
  const css = fs.readFileSync(path.join(outDir, href), 'utf8');
  return `<style>${css}</style>`;
});

// Preload the latin font file so headings don't flash.
const font = fs
  .readdirSync(path.join(outDir, 'assets'))
  .find((f) => /space-grotesk-latin-wght-normal.*\.woff2$/.test(f));
const fontPreload = font
  ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`
  : '';

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Sai Nagula: Websites, Ads & Automations',
  url: SITE,
  image: `${SITE}/img/og.jpg`,
  telephone: '+1-210-619-9349',
  email: 'sairamnagulaharshit@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Orlando', addressRegion: 'FL', addressCountry: 'US' },
  areaServed: ['Orlando, FL', 'Sanford, FL', 'Lake Mary, FL', 'Seminole County, FL', 'Central Florida'],
  priceRange: '$$',
  founder: { '@type': 'Person', name: 'Sai Nagula' },
  sameAs: ['https://www.linkedin.com/in/sairamnagula', 'https://github.com/sairam-nagula'],
};

const pages = [
  {
    route: '/',
    file: 'index.html',
    title: 'Sai Nagula | Websites, Ads & Automations for Central Florida Businesses',
    description:
      'Orlando-based software engineer building fast websites, Google & Facebook ads and automations for small businesses in Orlando, Sanford and Lake Mary. Fixed prices, you own everything.',
    jsonLd: localBusiness,
  },
  {
    route: '/portfolio',
    file: 'portfolio/index.html',
    title: 'Sai Nagula | Software & AI Engineer Portfolio',
    description:
      'Portfolio of Sai Nagula: Digital Product Analyst at Margaritaville at Sea, former AI Systems Engineer intern at Northrop Grumman, Georgia Tech M.S. CS (ML) student.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Sai Nagula',
      url: `${SITE}/portfolio`,
      jobTitle: 'Software & AI Engineer',
      sameAs: localBusiness.sameAs,
    },
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of pages) {
  const url = SITE + (page.route === '/' ? '/' : page.route);
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:image" content="${SITE}/img/og.jpg">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    fontPreload,
    `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>`,
  ].join('\n    ');

  const html = template.replace('<!--app-head-->', head).replace('<!--app-html-->', render(page.route));
  const dest = path.join(outDir, page.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log(`prerendered ${page.route} -> build/${page.file} (${(html.length / 1024).toFixed(1)} KB)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
