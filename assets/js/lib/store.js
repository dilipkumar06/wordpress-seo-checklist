// Projects live in the browser's localStorage. Everything read from storage or a file is rebuilt field by field.
export const KEY = 'wp-seo-toolkit';
export const STATUSES = ['not-started', 'in-progress', 'needs-review', 'passed', 'failed', 'completed', 'na'];
export const STATUS_LABEL = { 'not-started': 'Not started', 'in-progress': 'In progress', 'needs-review': 'Needs review', passed: 'Passed', failed: 'Failed', completed: 'Completed', na: 'Not applicable' };
export const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];
export const SITE_TYPES = ['Business site', 'Blog or publisher', 'Online shop', 'Other'];
export const SEO_PLUGINS = ['None or not sure', 'Yoast SEO', 'Rank Math', 'AIOSEO', 'SEOPress'];
export const CACHE_PLUGINS = ['None or not sure', 'WP Rocket', 'LiteSpeed Cache', 'W3 Total Cache', 'WP Super Cache', 'Host caching'];
export const FLAGS = [['woo', 'Uses WooCommerce'], ['multilingual', 'More than one language'], ['local', 'Serves a local area'], ['migration', 'Migration planned']];

const text = (v, max) => String(v ?? '').slice(0, max);
const oneOf = (v, list) => (list.includes(v) ? v : list[0]);
const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
let counter = 0;
export const newId = () => `p${Date.now().toString(36)}${(counter += 1)}`;

export function cleanProject(p = {}) {
  const items = {};
  for (const [id, it] of Object.entries(p.items ?? {}).slice(0, 600)) {
    if (!/^[A-Z]{2,4}-\d{2,3}$/.test(id)) continue;
    items[id] = { status: oneOf(it?.status, STATUSES), note: text(it?.note, 2000), evidence: text(it?.evidence, 2000),
      priority: PRIORITIES.includes(it?.priority) ? it.priority : '', target: date(it?.target), done: date(it?.done) };
  }
  return { id: /^p[a-z0-9]{1,30}$/.test(p.id) ? p.id : newId(), name: text(p.name, 80) || 'My website', url: text(p.url, 200),
    type: oneOf(p.type, SITE_TYPES), seo: oneOf(p.seo, SEO_PLUGINS), cache: oneOf(p.cache, CACHE_PLUGINS),
    flags: Object.fromEntries(FLAGS.map(([k]) => [k, p.flags?.[k] === true])),
    off: (Array.isArray(p.off) ? p.off : []).filter((c) => /^[a-z]{2,20}$/.test(c)).slice(0, 20),
    archived: p.archived === true, items };
}

export function cleanState(data = {}) {
  const projects = (Array.isArray(data.projects) ? data.projects : []).slice(0, 100).map(cleanProject);
  if (!projects.length) projects.push(cleanProject());
  return { version: 1, projects, current: projects.some((p) => p.id === data.current) ? data.current : projects[0].id,
    brand: { name: text(data.brand?.name, 80), note: text(data.brand?.note, 300), credit: data.brand?.credit !== false } };
}

export const isApplicable = (project, check) => !project.off.includes(check.category) && (check.applies === 'all' || project.flags[check.applies] === true);
export const itemOf = (project, id) => project.items[id] ?? { status: 'not-started', note: '', evidence: '', priority: '', target: '', done: '' };

// "Done" means passed or completed. Not-applicable checks leave the total.
export function progress(checks, project) {
  const list = checks.filter((c) => isApplicable(project, c) && itemOf(project, c.id).status !== 'na');
  const done = list.filter((c) => ['passed', 'completed'].includes(itemOf(project, c.id).status)).length;
  return { done, total: list.length, percent: list.length ? Math.round((done / list.length) * 100) : 0 };
}

export function load(storage = globalThis.localStorage) {
  try { const raw = storage.getItem(KEY); return { state: cleanState(raw ? JSON.parse(raw) : {}), error: '' }; } catch {
    return { state: cleanState(), error: 'Saved data could not be read. Nothing was deleted; export or clear site data in your browser.' };
  }
}
export function save(state, storage = globalThis.localStorage) {
  try { storage.setItem(KEY, JSON.stringify(state)); return ''; } catch { return 'This browser did not save the change. Storage may be full or blocked.'; }
}
