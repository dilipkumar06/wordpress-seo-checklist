import { $, $$, el, table, state, persist, replaceState, current, projectOptions, download, readFile, announce, loadChecks } from '../common.js';
import { cleanProject, cleanState, newId, progress, itemOf, isApplicable, STATUS_LABEL, PRIORITIES, FLAGS } from '../lib/store.js';

const { checks, categories } = await loadChecks();
const form = $('#settings');

function fill() {
  const p = current();
  projectOptions($('#project'));
  for (const k of ['name', 'url', 'type', 'seo', 'cache']) form.elements[k].value = p[k];
  for (const [k] of FLAGS) form.elements[`flag-${k}`].checked = p.flags[k];
  for (const c of categories) form.elements[`cat-${c.id}`].checked = !p.off.includes(c.id);
  $('#archive').textContent = p.archived ? 'Restore' : 'Archive';
  dashboard();
}

function dashboard() {
  const p = current();
  const all = progress(checks, p);
  const rows = categories.map((c) => {
    const list = checks.filter((x) => x.category === c.id);
    const r = progress(list, p);
    return [el('a', { href: `checklist.html?category=${c.id}` }, c.name), r.total ? `${r.done} of ${r.total}` : 'Not applicable', r.total ? `${r.percent}%` : '-'];
  });
  const open = checks.filter((c) => isApplicable(p, c) && !['passed', 'completed', 'na'].includes(itemOf(p, c.id).status))
    .map((c) => ({ c, it: itemOf(p, c.id), rank: PRIORITIES.indexOf(itemOf(p, c.id).priority || c.priority) }))
    .sort((a, b) => Number(b.it.status === 'failed') - Number(a.it.status === 'failed') || a.rank - b.rank).slice(0, 10);
  $('#dashboard').replaceChildren(
    el('p', {}, el('progress', { max: 100, value: all.percent, ariaLabel: 'Completion' }), ` ${all.done} of ${all.total} applicable checks done (${all.percent}%)`),
    table(['Category', 'Done', 'Progress'], rows, 'Progress by category'),
    table(['Check', 'Priority', 'Status', 'Target date'], open.map(({ c, it }) => [el('a', { href: `checklist.html?q=${c.id}` }, `${c.id} ${c.title}`), it.priority || c.priority, STATUS_LABEL[it.status], it.target || '-']), 'Next ten things to do'));
}

form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', (e) => {
  const p = current();
  for (const k of ['url', 'type', 'seo', 'cache']) p[k] = form.elements[k].value;
  p.name = form.elements.name.value.trim() || 'My website';
  if (p.type === 'Online shop' && e.target.name === 'type') form.elements['flag-woo'].checked = true;
  for (const [k] of FLAGS) p.flags[k] = form.elements[`flag-${k}`].checked;
  p.off = categories.filter((c) => !form.elements[`cat-${c.id}`].checked).map((c) => c.id);
  persist(); projectOptions($('#project')); dashboard();
});
$('#project').addEventListener('change', (e) => { state().current = e.target.value; persist(); fill(); });
const add = (project, message) => { state().projects.push(project); state().current = project.id; persist(); fill(); announce(message); };
$('#new').addEventListener('click', () => add(cleanProject({ name: `Website ${state().projects.length + 1}` }), 'Project created. Fill in its details below.'));
$('#duplicate').addEventListener('click', () => add(cleanProject({ ...structuredClone(current()), id: newId(), name: `${current().name} copy` }), 'Project duplicated.'));
$('#archive').addEventListener('click', () => { const p = current(); p.archived = !p.archived; persist(); fill(); announce(p.archived ? 'Project archived.' : 'Project restored.'); });
$('#delete').addEventListener('click', () => {
  if (!confirm(`Delete "${current().name}" and its progress? This cannot be undone.`)) return;
  replaceState(cleanState({ ...state(), projects: state().projects.filter((p) => p.id !== current().id) }));
  fill(); announce('Project deleted.');
});
$('#export').addEventListener('click', () => download('wordpress-seo-projects.json', JSON.stringify(state(), null, 2)));
$('#import').addEventListener('change', async (e) => {
  try {
    const text = await readFile(e.target);
    if (text == null) return;
    const data = JSON.parse(text);
    if (!Array.isArray(data.projects) || !data.projects.length) throw new Error('No projects');
    // Added beside existing projects, never over them.
    const have = new Set(state().projects.map((p) => p.id));
    const incoming = data.projects.slice(0, 100).map((p) => cleanProject(have.has(p?.id) ? { ...p, id: newId() } : p));
    state().projects.push(...incoming); state().current = incoming[0].id; persist(); fill();
    announce(`${incoming.length} project(s) imported.`);
  } catch { announce('That file is not a project export from this toolkit.', true); }
});
fill();
$('#fields').disabled = false; // Off until now: the saved settings would replace anything typed earlier.
