import { $, el, state, persist, current, projectOptions, announce, loadChecks } from '../common.js';
import { progress, itemOf, isApplicable, STATUSES, STATUS_LABEL, PRIORITIES } from '../lib/store.js';

const { checks, categories } = await loadChecks();
const form = $('#filters');
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const query = new URLSearchParams(location.search);
for (const k of ['category', 'q']) if (query.has(k)) form.elements[k].value = query.get(k);

function update(id, patch) {
  const p = current();
  p.items[id] = { ...itemOf(p, id), ...patch };
  persist(); summary();
}
function summary() {
  const all = progress(checks, current());
  $('#summary').replaceChildren(el('progress', { max: 100, value: all.percent, ariaLabel: 'Completion' }), ` ${all.done} of ${all.total} applicable checks done (${all.percent}%). This is not a Google score.`);
}
const labelled = (text, control) => el('label', {}, text, control);
const options = (list, value) => list.map(([v, l]) => el('option', { value: v, selected: v === value }, l));

// The form is built the first time a card is opened, which keeps the page light.
function more(c, it, done) {
  const details = el('details', {}, el('summary', {}, 'How to do it and record evidence'));
  details.addEventListener('toggle', () => {
    const now = itemOf(current(), c.id);
    details.append(
      el('dl', {}, [['Implement', c.implement], ['Verify', c.verify], ['Expected result', c.expected], ['Common mistake', c.mistake]].flatMap(([t, d]) => [el('dt', {}, t), el('dd', {}, d)])),
      el('p', {}, el('a', { href: c.reference, rel: 'noopener' }, 'Reference'), ` · Reviewed ${c.reviewed}`),
      el('div', { className: 'row' }, labelled('Your priority', el('select', { onchange: (e) => { update(c.id, { priority: e.target.value }); render(); } }, options([['', `Default (${c.priority})`], ...PRIORITIES.map((p) => [p, p])], now.priority))),
        labelled('Target date', el('input', { type: 'date', value: now.target, onchange: (e) => update(c.id, { target: e.target.value }) })), labelled('Completed on', done)),
      labelled('Evidence (URL, screenshot name, result)', el('textarea', { rows: 2, maxLength: 2000, value: now.evidence, onchange: (e) => update(c.id, { evidence: e.target.value }) })),
      labelled('Implementation notes', el('textarea', { rows: 2, maxLength: 2000, value: now.note, onchange: (e) => update(c.id, { note: e.target.value }) })));
  }, { once: true });
  return details;
}

function card(c) {
  const it = itemOf(current(), c.id);
  const done = el('input', { type: 'date', value: it.done, onchange: (e) => update(c.id, { done: e.target.value }) });
  const box = el('div', { className: 'check' });
  const status = el('select', { ariaLabel: `Status for ${c.id}`, onchange: (e) => {
    const value = e.target.value;
    const finished = ['passed', 'completed'].includes(value);
    done.value = finished ? done.value || today() : '';
    box.dataset.status = finished ? 'done' : '';
    update(c.id, { status: value, done: done.value });
  } }, options(STATUSES.map((s) => [s, STATUS_LABEL[s]]), it.status));
  const priority = it.priority || c.priority;
  box.dataset.status = ['passed', 'completed'].includes(it.status) ? 'done' : '';
  box.append(
    el('div', { className: 'check-head' }, el('h3', {}, `${c.id} ${c.title}`), el('span', { className: `tag p-${priority.toLowerCase()}` }, priority), status),
    el('p', {}, c.description),
    more(c, it, done));
  return box;
}

function render() {
  const p = current();
  const { q, category, priority, status } = Object.fromEntries(new FormData(form));
  const needle = q.trim().toLowerCase();
  const shown = checks.filter((c) => isApplicable(p, c) && (!category || c.category === category) && (!priority || (itemOf(p, c.id).priority || c.priority) === priority)
    && (!status || itemOf(p, c.id).status === status) && (!needle || `${c.id} ${c.title} ${c.description} ${c.implement}`.toLowerCase().includes(needle)));
  const groups = categories.map((cat) => {
    const list = shown.filter((c) => c.category === cat.id);
    if (!list.length) return null;
    const r = progress(checks.filter((c) => c.category === cat.id), p);
    return el('section', {}, el('div', { className: 'cat-head' }, el('h2', {}, cat.name), el('span', {}, `${r.done}/${r.total} done`)), list.map(card));
  }).filter(Boolean);
  const hidden = category && !shown.length && checks.some((c) => c.category === category && !isApplicable(p, c));
  $('#list').replaceChildren(el('p', { className: 'muted' }, `${shown.length} checks shown`), ...groups,
    ...(hidden ? [el('p', { className: 'notice' }, 'These checks do not apply to this project. Change its settings on ', el('a', { href: 'projects.html' }, 'Projects'), '.')] : []));
  summary();
}

projectOptions(form.elements.project);
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', (e) => { if (e.target.name === 'project') { state().current = e.target.value; persist(); } render(); });
form.addEventListener('reset', () => setTimeout(() => { projectOptions(form.elements.project); for (const k of ['q', 'category']) form.elements[k].value = ''; render(); }));
$('#reset-all').addEventListener('click', () => {
  if (!confirm(`Reset all statuses, notes and evidence for "${current().name}"? This cannot be undone.`)) return;
  current().items = {}; persist(); render(); announce('Progress reset.');
});
render();
