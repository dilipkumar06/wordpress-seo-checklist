import './lib/cta.js';
import * as store from './lib/store.js';

export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// Text is always set as text nodes, never parsed as HTML.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k in node && k !== 'list') node[k] = v;
    else node.setAttribute(k, v);
  }
  node.append(...children.flat().filter((c) => c != null && c !== false));
  return node;
}

export const table = (head, rows, caption) => el('div', { className: 'scroll', tabIndex: 0 }, el('table', {}, el('caption', { textContent: caption }),
  el('thead', {}, el('tr', {}, head.map((h) => el('th', { scope: 'col' }, h)))), el('tbody', {}, rows.map((r) => el('tr', {}, r.map((c) => el('td', {}, c)))))));

export function announce(message, isError = false) {
  const box = $('#status');
  box.textContent = message;
  box.className = message ? (isError ? 'notice error' : 'notice') : '';
}

export function download(name, content, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = el('a', { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function readFile(input, max = 3_000_000) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return null;
  if (file.size > max) { announce('That file is larger than 3 MB.', true); return null; }
  return file.text();
}

// Loads a chosen file into the text box beside it.
export const fileInto = (id) => $(`#${id}-file`).addEventListener('change', async (e) => { const t = await readFile(e.target); if (t != null) { $(`#${id}`).value = t; announce('File loaded.'); } });

// Lets the browser respond to the visitor between slices of long work.
export const pause = () => (globalThis.scheduler?.yield ? scheduler.yield() : new Promise((done) => setTimeout(done)));

// Buttons have nothing to act on until the page data is here, so they stay off while it loads.
let pending = 0, held = [];
export async function whileLoading(load) {
  if (!pending++) { held = $$('main :is(button, select, input[type="file"]):not(:disabled)'); for (const n of held) n.disabled = true; }
  try { return await load; } finally { if (!--pending) for (const n of held) n.disabled = false; }
}
export const loadChecks = () => whileLoading(fetch(new URL('../../data/checklist.json', import.meta.url)).then((r) => r.json()));

let loaded;
export function state() {
  if (!loaded) { loaded = store.load(); if (loaded.error) announce(loaded.error, true); }
  return loaded.state;
}
export function replaceState(next) { loaded = { state: next, error: '' }; persist(); }
export function persist() { const e = store.save(state()); if (e) announce(e, true); return !e; }
export const current = () => state().projects.find((p) => p.id === state().current) ?? state().projects[0];
export function projectOptions(select) {
  select.replaceChildren(...state().projects.map((p) => el('option', { value: p.id, selected: p.id === state().current }, p.archived ? `${p.name} (archived)` : p.name)));
}

$('#theme')?.addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('wp-theme', root.dataset.theme); } catch { /* not saved */ }
});
$('#menu')?.addEventListener('click', (e) => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open')));
