// Renders the page to static HTML after `vite build`, so content shows up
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

const url = `${SITE}/`;
const title = 'Sai Nagula | Software & AI Engineer';
const description =
  'Portfolio of Sai Nagula: Digital Product Analyst at Margaritaville at Sea, former AI Systems Engineer intern at Northrop Grumman, Georgia Tech M.S. CS (ML) student.';
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sai Nagula',
  url,
  image: `${SITE}/img/og.jpg`,
  jobTitle: 'Software & AI Engineer',
  sameAs: ['https://www.linkedin.com/in/sairamnagula', 'https://github.com/sairam-nagula'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const head = [
  `<title>${esc(title)}</title>`,
  `<meta name="description" content="${esc(description)}">`,
  `<link rel="canonical" href="${url}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:url" content="${url}">`,
  `<meta property="og:title" content="${esc(title)}">`,
  `<meta property="og:description" content="${esc(description)}">`,
  `<meta property="og:image" content="${SITE}/img/og.jpg">`,
  `<meta name="twitter:card" content="summary_large_image">`,
  fontPreload,
  `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
].join('\n    ');

const html = template.replace('<!--app-head-->', head).replace('<!--app-html-->', render());
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log(`prerendered / -> build/index.html (${(html.length / 1024).toFixed(1)} KB)`);

fs.rmSync(ssrDir, { recursive: true, force: true });
