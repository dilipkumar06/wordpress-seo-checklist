import { itemOf, isApplicable, progress, STATUS_LABEL, PRIORITIES } from './store.js';

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function csv(rows) {
  return rows.map((row) => row.map((v) => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // spreadsheets would run this as a formula
    return `"${s.replace(/"/g, '""')}"`;
  }).join(',')).join('\r\n');
}

export const LIMITATIONS = [
  'Statuses and evidence were recorded by the person using the checklist. The toolkit did not verify them on the website.',
  'Completion is a record of work done, not a Google score.',
  'No checklist guarantees rankings, indexing or rich results.',
];

// One neutral structure feeds every export format.
export function build({ checks, project, brand = {}, date = new Date().toISOString() }) {
  const list = checks.filter((c) => isApplicable(project, c));
  const rank = (c) => PRIORITIES.indexOf(itemOf(project, c.id).priority || c.priority);
  const by = (...statuses) => list.filter((c) => statuses.includes(itemOf(project, c.id).status)).sort((a, b) => rank(a) - rank(b));
  const row = (c) => { const it = itemOf(project, c.id); return [c.id, `${it.priority || c.priority}: ${c.title}`, STATUS_LABEL[it.status], [it.evidence, it.note].filter(Boolean).join(' / ')]; };
  const head = ['Check', 'Priority and title', 'Status', 'Evidence and notes'];
  const fixes = by('failed', 'needs-review', 'in-progress').map((c) => [c.id, c.title, c.implement, c.verify]);
  const p = progress(checks, project);
  return {
    title: 'WordPress SEO report', brand,
    meta: [['Website', `${project.name}${project.url ? ` (${project.url})` : ''}`], ['Report date', date.slice(0, 10)], ['Scope', `${list.length} applicable checks; SEO plugin: ${project.seo}; caching: ${project.cache}`],
      ['Completion', `${p.done} of ${p.total} (${p.percent}%)`], ['Method', 'Manual checklist']],
    sections: [
      { title: 'Failed checks', head, rows: by('failed').map(row) },
      { title: 'Warnings (needs review or in progress)', head, rows: by('needs-review', 'in-progress').map(row) },
      { title: 'Recommendations in priority order', head: ['Check', 'Title', 'How to implement', 'How to verify'], rows: fixes },
      { title: 'Passed checks', head, rows: by('passed', 'completed').map(row) },
      { title: 'Not applicable', head, rows: by('na').map(row) },
      { title: 'Unverified checks', head: ['Check', 'Priority', 'Title'], rows: by('not-started').map((c) => [c.id, itemOf(project, c.id).priority || c.priority, c.title]) },
    ],
    notes: LIMITATIONS,
  };
}

export const toJSON = (r) => JSON.stringify(r, null, 2);
export const toCSV = (r) => csv([...(r.brand.name ? [['Prepared by', r.brand.name]] : []), ...r.meta, [], ...r.sections.flatMap((s) => [[s.title], s.head, ...s.rows, []]), ['Limitations'], ...r.notes.map((n) => [n]), ...(r.credit ? [[], [r.credit.text, r.credit.url]] : [])]);
const md = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').replace(/</g, '&lt;');
export const toMarkdown = (r) => [`# ${r.title}`, ...(r.brand.name ? ['', `Prepared by ${md(r.brand.name)}`] : []), '', ...r.meta.map(([k, v]) => `- ${k}: ${md(v)}`), '',
  ...r.sections.flatMap((s) => [`## ${s.title}`, '', ...(s.rows.length ? [`| ${s.head.join(' | ')} |`, `|${s.head.map(() => '---').join('|')}|`, ...s.rows.map((row) => `| ${row.map(md).join(' | ')} |`)] : ['None.']), '']),
  '## Limitations', '', ...r.notes.map((n) => `- ${n}`), '', ...(r.credit ? [`${r.credit.text} [Professional assistance](${r.credit.url})`, ''] : [])].join('\n');
export const bodyHTML = (r) => `<h1>${esc(r.title)}</h1>${r.brand.name ? `<p><strong>Prepared by ${esc(r.brand.name)}</strong> ${esc(r.brand.note)}</p>` : ''}
<dl>${r.meta.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
${r.sections.map((s) => `<h2>${esc(s.title)}</h2>${s.rows.length ? `<div class="scroll" tabindex="0"><table><thead><tr>${s.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p>None.</p>'}`).join('')}
<h2>Limitations</h2><ul>${r.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
${r.credit ? `<p class="credit">${esc(r.credit.text)} <a href="${esc(r.credit.url)}">Professional assistance</a></p>` : ''}`;
export const toHTML = (r) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(r.title)}</title>
<style>body{font:14px/1.5 system-ui,sans-serif;max-width:900px;margin:32px auto;padding:0 16px;color:#111}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top;overflow-wrap:anywhere}dt{font-weight:600}dd{margin:0 0 6px}</style></head><body>${bodyHTML(r)}</body></html>`;
