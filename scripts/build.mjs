// Generates the HTML pages, data file and sitemap. Run: npm run build
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { allChecks, CATEGORIES, REVIEWED } from './checks/index.mjs';
import * as guides from './content/guides.mjs';
import * as brand from './content/branding.mjs';
import { esc } from '../assets/js/lib/report.js';
import { STATUSES, STATUS_LABEL, PRIORITIES, SITE_TYPES, SEO_PLUGINS, CACHE_PLUGINS, FLAGS } from '../assets/js/lib/store.js';

// Change SITE_URL when you use a custom domain.
const SITE_URL = (process.env.SITE_URL || 'https://dilipkumar06.github.io/wordpress-seo-checklist/').replace(/\/?$/, '/');
const REPO = 'https://github.com/dilipkumar06/wordpress-seo-checklist';
const APP = 'WordPress SEO Toolkit';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const checks = allChecks();
const out = (path, body) => { mkdirSync(dirname(join(ROOT, path)), { recursive: true }); writeFileSync(join(ROOT, path), body); };
const pages = [];
rmSync(join(ROOT, 'pages'), { recursive: true, force: true });

const NAV = [['pages/projects.html', 'Projects'], ['pages/checklist.html', 'Checklist'], ['pages/analyzer.html', 'Page analyzer'], ['pages/sitemap.html', 'Sitemap'],
  ['pages/robots.html', 'Robots.txt'], ['pages/reports.html', 'Reports'], ['pages/docs.html', 'Guides']];
const FOOT = [['pages/faq.html', 'FAQ'], ['pages/changelog.html', 'Changelog'], ['pages/about.html', 'About'], ['pages/enquiry.html', 'Contact']];

function page(path, { title, description, body, script = 'common.js', jsonld, noindex }) {
  const notFound = path === '404.html';
  const up = '../'.repeat(path.split('/').length - 1);
  const url = SITE_URL + (path === 'index.html' ? '' : path);
  const links = (list) => list.map(([href, label]) => `<li><a href="${up}${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  if (!noindex) pages.push(url);
  out(path, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
${notFound ? `<base href="${new URL(SITE_URL).pathname}">\n` : ''}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}assets/images/social.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="WordPress SEO Toolkit, by Dilip Kumar">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}assets/css/app.css">
<script src="${up}assets/js/theme.js"></script>
<script type="module" src="${up}assets/js/${script}"></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body>
<a class="skip" href="${notFound ? '404.html' : ''}#main">Skip to content</a>
<header>
<a class="logo" href="${up || './'}"><img src="${up}assets/icons/favicon.svg" alt="" width="20" height="20"> ${APP}</a>
<button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><ul>${links(NAV)}${brand.headerItem(up, path)}</ul></nav>
<button id="theme" type="button">Theme</button>
</header>
<main id="main">
<div id="status" role="status" aria-live="polite"></div>
<noscript><p class="notice">The interactive tools need JavaScript. The checklist guides are readable without it.</p></noscript>
${body}
</main>
<footer>
${brand.footer({ up, app: APP, about: 'Free checklist and analyzers for WordPress and WooCommerce sites.', repo: REPO, docs: 'pages/docs.html' })}
<nav aria-label="Footer"><ul>${links(FOOT)}</ul></nav>
<p>Free and open source under the MIT licence. Not affiliated with WordPress, WooCommerce or Google.</p>
</footer>
</body>
</html>
`);
}

const field = (label, control) => `<label>${label}${control}</label>`;
const select = (name, list, id = name) => `<select id="${id}" name="${name}">${list.map((v) => `<option value="${esc(v[0])}">${esc(v[1])}</option>`).join('')}</select>`;
const same = (list) => list.map((v) => [v, v]);
const ul = (list) => `<ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
const cta = (after) => brand.contextual(after, 'Need help resolving WordPress SEO issues?', 'Get professional assistance with technical SEO, WooCommerce and website optimization');
const area = (id, label, rows = 10) => `${field(label, `<textarea id="${id}" rows="${rows}" spellcheck="false"></textarea>`)}<div class="row">${field(`Or choose a file`, `<input type="file" id="${id}-file" accept=".html,.htm,.xml,.txt">`)}</div>`;
const inCategory = (id) => checks.filter((c) => c.category === id);

page('index.html', {
  title: 'WordPress SEO Toolkit: free WordPress and WooCommerce SEO checklist',
  description: `Free WordPress SEO checklist with ${checks.length} checks, plus page, sitemap and robots.txt analyzers that run in your browser.`,
  jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: APP, url: SITE_URL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: brand.person },
  body: `<h1>Check your WordPress SEO</h1>
<p class="lead">Work through ${checks.length} WordPress and WooCommerce checks, analyze page source, sitemaps and robots.txt, and export a report. No account; your data stays in this browser.</p>
<p class="row"><a class="button" href="pages/projects.html">Start a website project</a> <a href="pages/checklist.html">Open the checklist</a></p>
<h2>Tools</h2>
<dl class="tools">${[['projects', 'Projects', 'Set up each website so only the checks that apply are counted.'], ['checklist', 'Checklist', 'Record status, evidence, notes and target dates.'], ['analyzer', 'Page analyzer', 'Titles, canonicals, robots, headings, images, links, social tags and JSON-LD from pasted source.'], ['sitemap', 'Sitemap analyzer', 'Syntax, duplicates, dates and limits, with CSV export.'], ['robots', 'Robots.txt tester', 'Test whether a path is allowed and see warnings.'], ['reports', 'Reports', 'PDF, CSV, JSON, Markdown, HTML or print.']].map(([h, t, d]) => `<dt><a href="pages/${h}.html">${t}</a></dt><dd>${d}</dd>`).join('')}</dl>
<p>A finished checklist is a record of work, not a score from Google.</p>
${brand.assistance(REPO, 'WordPress and WooCommerce problems are a good place to start.')}
${brand.explore('wp')}`,
});

page('pages/projects.html', {
  title: 'Website SEO projects and dashboard', script: 'pages/projects.js', description: 'Create a project for each WordPress site, choose what applies and see progress by category.',
  body: `<h1>Projects</h1>
<p>Saved in this browser only. Clearing site data removes them, so export a copy now and then.</p>
<div class="row">${field('Project', '<select id="project"></select>')}<button type="button" id="new">New</button><button type="button" id="duplicate">Duplicate</button><button type="button" id="archive">Archive</button><button type="button" id="delete">Delete</button></div>
<form id="settings"><fieldset id="fields" disabled>
<div class="row">${field('Name', '<input name="name" maxlength="80" required>')}${field('Website address', '<input name="url" maxlength="200" inputmode="url">')}${field('Website type', select('type', same(SITE_TYPES)))}${field('SEO plugin', select('seo', same(SEO_PLUGINS)))}${field('Caching', select('cache', same(CACHE_PLUGINS)))}</div>
<fieldset><legend>About this site</legend>${FLAGS.map(([k, l]) => `<label class="inline"><input type="checkbox" name="flag-${k}"> ${l}</label>`).join('')}</fieldset>
<fieldset><legend>Checklist categories</legend>${CATEGORIES.map(([id, , name]) => `<label class="inline"><input type="checkbox" name="cat-${id}" checked> ${name}</label>`).join('')}</fieldset>
</fieldset></form>
<div class="row"><button type="button" id="export">Export projects</button>${field('Import projects', '<input type="file" id="import" accept=".json,application/json">')}</div>
<h2>Dashboard</h2>
<div id="dashboard" aria-live="polite"></div>
${cta('#dashboard')}`,
});

page('pages/checklist.html', {
  title: 'Interactive WordPress SEO checklist', script: 'pages/checklist.js', description: `Track ${checks.length} WordPress and WooCommerce SEO checks with status, evidence and notes.`,
  body: `<h1>Checklist</h1>
<p id="summary" aria-live="polite">Loading checks.</p>
<form id="filters" class="row filters">
${field('Project', '<select name="project"></select>')}${field('Search', '<input name="q" type="search">')}
${field('Category', select('category', [['', 'All'], ...CATEGORIES.map(([id, , n]) => [id, n])]))}
${field('Priority', select('priority', [['', 'All'], ...same(PRIORITIES)]))}
${field('Status', select('status', [['', 'All'], ...STATUSES.map((s) => [s, STATUS_LABEL[s]])], 'status-filter'))}
<button type="reset">Clear filters</button><button type="button" id="reset-all">Reset project progress</button>
</form>
<div id="list"></div>`,
});

page('pages/analyzer.html', {
  title: 'WordPress page SEO analyzer', script: 'pages/analyzer.js', description: 'Paste or upload a page source to check titles, meta tags, canonical, headings, images, links and structured data.',
  body: `<h1>Page analyzer</h1>
<p>Open your page, view its source (Ctrl+U, or Cmd+Option+U on a Mac), copy it and paste it here. It is read in your browser and nothing is run or sent. This site cannot fetch another site's pages itself.</p>
<form id="analyze">${field('Page address (optional)', '<input id="url" type="url" placeholder="https://example.com/page/">')}${area('source', 'Page source')}<button type="submit">Analyze</button></form>
<div id="result" tabindex="-1" aria-live="polite"></div>
${cta('#result')}
<p>Related: <a href="https://dilipkumar06.github.io/schema-markup-templates/pages/validator.html">validate structured data in detail</a> with the Schema Markup Toolkit.</p>`,
});

page('pages/sitemap.html', {
  title: 'XML sitemap analyzer', script: 'pages/sitemap.js', description: 'Check an XML sitemap or sitemap index for syntax, duplicate URLs, invalid dates and size limits.',
  body: `<h1>Sitemap analyzer</h1>
<p>Open your sitemap (often /wp-sitemap.xml or /sitemap_index.xml), view source, and paste it or upload the file. URLs are not requested, so status codes are not checked.</p>
<form id="analyze">${area('source', 'Sitemap XML')}<button type="submit">Analyze</button></form>
<div id="result" tabindex="-1" aria-live="polite"></div>
<p class="row"><button type="button" id="csv" hidden>Export CSV</button></p>
${cta('#result')}`,
});

page('pages/robots.html', {
  title: 'Robots.txt analyzer and tester for WordPress', script: 'pages/robots.js', description: 'Paste robots.txt to find warnings and test whether a crawler may fetch a path.',
  body: `<h1>Robots.txt tester</h1>
<p>Paste the contents of /robots.txt. robots.txt controls crawling, not indexing: a blocked URL can still appear in results, so it is not a way to remove pages.</p>
<form id="analyze">${area('source', 'robots.txt', 8)}<div class="row">${field('User agent', '<input id="agent" value="Googlebot">')}${field('Path to test', '<input id="path" value="/">')}</div><button type="submit">Test</button></form>
<div id="result" tabindex="-1" aria-live="polite"></div>
${cta('#result')}
<p class="muted">Matching follows RFC 9309. Google may treat unusual files differently.</p>`,
});

page('pages/reports.html', {
  title: 'WordPress SEO report generator', script: 'pages/reports.js', description: 'Export a WordPress SEO checklist report as PDF, CSV, JSON, Markdown, HTML or print.',
  body: `<h1>Reports</h1>
<form id="report">
<div class="row">${field('Project', '<select name="project"></select>')}${field('Prepared by (optional)', '<input name="brand" maxlength="80">')}${field('Contact or note (optional)', '<input name="note" maxlength="300">')}</div>
<label class="inline"><input type="checkbox" name="credit" checked> Add toolkit attribution and a help link</label>
<div class="row">${[['pdf', 'PDF'], ['csv', 'CSV'], ['json', 'JSON'], ['md', 'Markdown'], ['html', 'HTML'], ['print', 'Print']].map(([f, l]) => `<button type="button" data-format="${f}">${l}</button>`).join('')}</div>
<p class="muted">PDF uses standard fonts, so characters outside Latin-1 (for example Hindi or Chinese) show as "?". Use HTML or Print for those.</p>
</form>
${cta('#preview')}
<h2>Preview</h2><div id="preview" class="report"></div>`,
});

// One crawlable guide per category.
const checkArticle = (c) => `<section class="check" id="${c.id}"><h2>${c.id}: ${esc(c.title)}</h2>
<p><span class="tag p-${c.priority.toLowerCase()}">${c.priority}</span> ${esc(c.description)}</p>
<dl><dt>Implement</dt><dd>${esc(c.implement)}</dd><dt>Verify</dt><dd>${esc(c.verify)}</dd><dt>Expected result</dt><dd>${esc(c.expected)}</dd><dt>Common mistake</dt><dd>${esc(c.mistake)}</dd></dl>
<p class="muted"><a href="${c.reference}" rel="noopener">Reference</a> · Reviewed ${c.reviewed}</p></section>`;
const INTRO = {
  woocommerce: 'Product, category, filter, cart and feed settings that matter for a WooCommerce shop.',
  migration: 'Work in order: back up, list every URL, map redirects, protect staging, launch, test, then monitor. Keep the old site restorable until traffic is stable.',
};
for (const [id, , name] of CATEGORIES) {
  page(`pages/${id === 'woocommerce' || id === 'migration' ? id : `checks-${id}`}.html`, {
    title: id === 'woocommerce' ? 'WooCommerce SEO checklist' : id === 'migration' ? 'WordPress website migration SEO checklist' : `${name} checklist for WordPress`,
    description: `${inCategory(id).length} ${name.toLowerCase()} checks for WordPress with steps, verification and official references.`,
    body: `<h1>${esc(name)}</h1><p>${INTRO[id] ?? `${inCategory(id).length} checks. Each explains what to do and how to confirm it.`}</p>
<p><a class="button" href="checklist.html?category=${id}">Track these in the checklist</a></p>
${inCategory(id).map(checkArticle).join('\n')}`,
  });
}

const guideList = (list) => list.map(([name, what, steps, watch, ref]) => `<section id="${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}"><h2>${esc(name)}</h2><p>${esc(what)}</p>${ul(steps)}<p><strong>Watch out:</strong> ${esc(watch)} <a href="${ref}" rel="noopener">Official documentation</a></p></section>`).join('\n');
const guidePage = (path, title, description, intro, list) => page(path, { title, description, body: `<h1>${title}</h1><p>${intro}</p><h2>Change settings safely</h2>${ul(guides.SAFE)}${guideList(list)}<p class="muted">Menu names differ between plugin versions and were not checked against a specific release.</p>` });
guidePage('pages/seo-plugins.html', 'SEO plugin guides', 'Setup notes for Yoast SEO, Rank Math, AIOSEO and SEOPress.', 'Use one SEO plugin only.', guides.SEO);
guidePage('pages/performance-plugins.html', 'Performance plugin guides', 'Safe setup notes for WP Rocket, LiteSpeed Cache, W3 Total Cache and WP Super Cache.', 'Use one page cache only, and do not switch on every option.', guides.PERFORMANCE);
guidePage('pages/integrations.html', 'WordPress integration notes', 'SEO notes for WooCommerce, page builders, Site Kit, multilingual plugins and Redirection.', 'What to check when these are installed.', guides.INTEGRATIONS);

page('pages/core-web-vitals.html', {
  title: 'Core Web Vitals for WordPress', description: 'LCP, INP and CLS thresholds and where to start on a WordPress site.',
  body: `<h1>Core Web Vitals</h1>
<div class="scroll fit" tabindex="0"><table><caption>Thresholds at the 75th percentile of visits</caption><thead><tr><th scope="col">Metric</th><th scope="col">Good</th><th scope="col">Needs improvement</th><th scope="col">Poor</th></tr></thead><tbody>
<tr><td>LCP</td><td>2.5 s or less</td><td>over 2.5 s to 4 s</td><td>over 4 s</td></tr><tr><td>INP</td><td>200 ms or less</td><td>over 200 ms to 500 ms</td><td>over 500 ms</td></tr><tr><td>CLS</td><td>0.1 or less</td><td>over 0.1 to 0.25</td><td>over 0.25</td></tr></tbody></table></div>
<p>Google assesses these from real visits over 28 days. This toolkit does not measure speed. Use the <a href="https://dilipkumar06.github.io/core-web-vitals-checklist/">Core Web Vitals Toolkit</a> to test pages, then work through the <a href="checks-performance.html">performance checks</a>.</p>`,
});

page('pages/docs.html', {
  title: 'WordPress SEO guides and documentation', description: 'Every checklist category, plugin guide and tool explanation in one place.',
  body: `<h1>Guides</h1>
<h2>Checklist categories</h2><ul>${CATEGORIES.map(([id, , n]) => `<li><a href="${id === 'woocommerce' || id === 'migration' ? id : `checks-${id}`}.html">${n}</a> (${inCategory(id).length})</li>`).join('')}</ul>
<h2>Plugins and performance</h2><ul><li><a href="seo-plugins.html">SEO plugin guides</a></li><li><a href="performance-plugins.html">Performance plugin guides</a></li><li><a href="integrations.html">Integrations</a></li><li><a href="core-web-vitals.html">Core Web Vitals</a></li></ul>
<h2 id="data">How your data is stored</h2><p>Projects are kept in this browser's local storage. They are not synced, and clearing site data deletes them. Export a JSON copy from <a href="projects.html">Projects</a> to move or back them up.</p>
<h2 id="limits">What the tools cannot do</h2><ul><li>They do not fetch your website, so status codes, redirects and speed are not tested.</li><li>The page analyzer reads the HTML you provide; content added by JavaScript is only included if you paste the rendered HTML.</li><li>Checklist statuses are your own record.</li></ul>`,
});

page('pages/faq.html', { title: 'WordPress SEO Toolkit FAQ', description: 'Questions about data, accuracy and rankings.',
  body: `<h1>FAQ</h1>${[['Is it free?', 'Yes. There is no account and nothing is held back.'], ['Will finishing the checklist improve rankings?', 'It can remove problems, but nobody can guarantee rankings, indexing or rich results.'], ['Where is my data?', 'In your browser only, unless you export it.'], ['Can it audit my site from a URL?', 'No. A static site cannot read other websites. Paste or upload the source instead.'], ['Do I need WooCommerce?', 'No. WooCommerce checks are counted only when you tick it for a project.']].map(([q, a]) => `<h2>${q}</h2><p>${a}</p>`).join('')}` });
page('pages/changelog.html', { title: 'Changelog: WordPress SEO Toolkit', description: 'Release history of the WordPress SEO Toolkit.',
  body: `<h1>Changelog</h1><h2>1.0.2</h2><ul><li>Projects: the settings stay off until your saved ones have loaded, so a name typed early is no longer replaced.</li></ul><h2>1.0.1</h2><ul><li>Enquiry form: the button stays off until the page is ready. Before, pressing it on a slow connection could put the details you typed in the page address.</li><li>Buttons that need page data stay off until it has loaded, instead of ignoring the first press.</li><li>New link preview images that name the tool.</li><li>More space between links in lists, so they are easier to tap.</li><li>Checklist: search and filters respond much faster on slow phones, and open checks stay open while you filter.</li><li>Projects: choosing &quot;Online shop&quot; turns on the WooCommerce checks however the setting is changed.</li></ul><h2>1.0.0</h2>${ul([`${checks.length} checks in ${CATEGORIES.length} categories.`, 'Projects, checklist, page, sitemap and robots.txt analyzers, and reports.', 'Plugin and migration guides.'])}` });
page('pages/about.html', {
  title: 'About the WordPress SEO Toolkit', description: 'Who the toolkit is for and who maintains it.', jsonld: { '@context': 'https://schema.org', ...brand.person },
  body: `<h1>About</h1><p>A free toolkit for site owners, SEO professionals and developers working on WordPress and WooCommerce. It began as a short setup checklist.</p>
<h2>What it does not do</h2>${ul(['It does not promise rankings or rich results.', 'It does not log in to or change your website.', 'It does not collect anything about you.'])}
${brand.authorSection()}`,
});
page('pages/privacy.html', { title: 'Privacy: WordPress SEO Toolkit', description: 'What the toolkit stores and what it sends.',
  body: `<h1>Privacy</h1>${ul(['No accounts, cookies, analytics or third-party advertising. The pages mention the author\'s paid services; nothing tracks whether you click.', 'Projects, notes and evidence stay in this browser\'s local storage.', 'Source code, sitemaps and robots.txt you paste or upload are processed in the browser and are not sent anywhere or saved.', 'The project enquiry page stores and sends nothing. It writes a message for you to copy.', 'The site is served by GitHub Pages, which may log requests as GitHub describes.'])}<p>To delete everything, delete your projects or clear this site's data in your browser.</p>` });
page('pages/services.html', { title: 'Professional SEO services by Dilip Kumar', description: `Technical SEO, WordPress, WooCommerce, speed, structured data, audit and migration services from the maintainer of the ${APP}.`, body: brand.servicesBody() });
page('pages/enquiry.html', { title: `Project enquiry: ${APP}`, description: 'Prepare a project enquiry for SEO or website optimization work and send it on LinkedIn.', script: 'pages/enquiry.js', body: brand.enquiryBody() });
page('404.html', { title: 'Page not found', description: 'The page you asked for does not exist.', noindex: true, body: '<h1>Page not found</h1><p><a href="./">Go to the home page</a> or <a href="pages/checklist.html">open the checklist</a>.</p>' });

out('data/checklist.json', `${JSON.stringify({ reviewed: REVIEWED, categories: CATEGORIES.map(([id, , name]) => ({ id, name })), checks }, null, 1)}\n`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}sitemap.xml\n`);
out('.nojekyll', '');
console.log(`Built ${pages.length + 1} pages and ${checks.length} checks.`);
