import { $, el, table, fileInto, announce } from '../common.js';
import { analyze } from '../lib/analyze.js';

const LEVEL = { error: 'Problem', warning: 'Warning', ok: 'Pass', info: 'Info' };
fileInto('source');
$('#analyze').addEventListener('submit', (e) => {
  e.preventDefault();
  const source = $('#source').value;
  if (!/<[a-z!]/i.test(source)) return announce('Paste the HTML source of a page first.', true);
  const { findings, headings } = analyze(source, $('#url').value.trim());
  const order = Object.keys(LEVEL);
  findings.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
  const n = (level) => findings.filter((f) => f.level === level).length;
  announce('');
  $('#result').replaceChildren(
    el('p', { className: `assessment ${n('error') ? 'failed' : 'passed'}` }, `${n('error')} problems, ${n('warning')} warnings, ${n('ok')} passes`),
    table(['Result', 'Area', 'Finding', 'Evidence', 'What to do'], findings.map((f) => [el('span', { className: `badge ${f.level}` }, LEVEL[f.level]), f.area, f.message, f.evidence || '-', f.fix || '-']), 'Findings from the source you provided'),
    table(['Level', 'Heading'], headings.slice(0, 100).map((h) => [`H${h.level}`, h.text || '(empty)']), 'Heading outline'),
    el('p', { className: 'muted' }, 'Check by hand: whether the text answers the visitor, redirects and status codes, speed, and how the page renders.'));
});
