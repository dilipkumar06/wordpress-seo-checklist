import { $, el, table, fileInto, announce } from '../common.js';
import { parseRobots, isAllowed, wordpressNotes } from '../lib/robots.js';

fileInto('source');
$('#analyze').addEventListener('submit', (e) => {
  e.preventDefault();
  const source = $('#source').value;
  if (!source.trim()) return announce('Paste or upload robots.txt first.', true);
  if (/^\s*</.test(source)) return announce('That looks like HTML, not robots.txt.', true);
  const robots = parseRobots(source);
  let path = $('#path').value.trim() || '/';
  try { if (/^https?:/i.test(path)) { const u = new URL(path); path = u.pathname + u.search; } } catch { /* use as typed */ }
  if (!path.startsWith('/')) path = `/${path}`;
  const agent = $('#agent').value.trim() || 'Googlebot';
  const r = isAllowed(robots, agent, path);
  announce('');
  const list = (title, items) => (items.length ? [el('h2', {}, title), el('ul', {}, items.map((x) => el('li', {}, x)))] : []);
  $('#result').replaceChildren(
    el('p', { className: `assessment ${r.allowed ? 'passed' : 'failed'}` }, `${agent} may ${r.allowed ? '' : 'not '}crawl ${path}`),
    el('p', {}, r.rule ? `Decided by line ${r.rule.line}: ${r.rule.allow ? 'Allow' : 'Disallow'}: ${r.rule.path} (group "${r.group}")` : 'No rule matches, so crawling is allowed.'),
    ...list('Syntax warnings', robots.warnings), ...list('WordPress notes', wordpressNotes(robots)),
    table(['User agents', 'Rules'], robots.groups.map((g) => [g.agents.join(', '), g.rules.map((x) => `${x.allow ? 'Allow' : 'Disallow'}: ${x.path}`).join(' | ') || 'None']), 'Groups'),
    ...list('Sitemaps declared', robots.sitemaps));
});
