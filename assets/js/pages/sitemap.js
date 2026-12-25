import { $, el, table, fileInto, announce, download } from '../common.js';
import { parseSitemap } from '../lib/sitemap.js';
import { csv } from '../lib/report.js';

let rows = [];
fileInto('source');
$('#analyze').addEventListener('submit', (e) => {
  e.preventDefault();
  const source = $('#source').value;
  if (!source.trim()) return announce('Paste or upload sitemap XML first.', true);
  const r = parseSitemap(source);
  rows = r.rows;
  const bad = rows.filter((x) => x.issues.length);
  announce('');
  $('#csv').hidden = !rows.length;
  $('#result').replaceChildren(
    el('p', { className: `assessment ${r.errors.length || bad.length ? 'failed' : 'passed'}` }, `${rows.length} entries${r.kind === 'sitemapindex' ? ' (sitemap index)' : ''}, ${bad.length} with issues, ${r.errors.length} file problems`),
    ...(r.errors.length ? [el('ul', {}, r.errors.map((x) => el('li', {}, x)))] : []),
    ...(rows.length ? [table(['URL', 'Lastmod', 'Issues'], (bad.length ? bad : rows).slice(0, 200).map((x) => [x.loc || '-', x.lastmod || '-', x.issues.join(', ') || 'None']),
      `${bad.length ? 'Entries with issues' : 'Entries'} (first 200)`)] : []));
});
$('#csv').addEventListener('click', () => download('sitemap-urls.csv', csv([['URL', 'Lastmod', 'Issues'], ...rows.map((x) => [x.loc, x.lastmod, x.issues.join('; ')])]), 'text/csv'));
