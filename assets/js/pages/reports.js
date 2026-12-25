import { $, state, persist, download, announce, projectOptions, loadChecks } from '../common.js';
import * as report from '../lib/report.js';
import { toPDF } from '../lib/pdf.js';
import { CREDIT } from '../lib/author.js';

const { checks } = await loadChecks();
const form = $('#report');
projectOptions(form.elements.project);
form.elements.brand.value ||= state().brand.name;
form.elements.note.value ||= state().brand.note;
form.elements.credit.checked = state().brand.credit;

function make() {
  const project = state().projects.find((p) => p.id === form.elements.project.value);
  const built = report.build({ checks, project, brand: { name: form.elements.brand.value.trim(), note: form.elements.note.value.trim() } });
  return { ...built, credit: form.elements.credit.checked ? { text: CREDIT, url: 'https://dilipkumar06.github.io/wordpress-seo-checklist/pages/services.html' } : null };
}
// bodyHTML escapes every value it receives.
const preview = () => { $('#preview').innerHTML = report.bodyHTML(make()).replace('<h1>', '<h2>').replace('</h1>', '</h2>'); };
form.addEventListener('input', () => { state().brand = { name: form.elements.brand.value, note: form.elements.note.value, credit: form.elements.credit.checked }; state().current = form.elements.project.value; persist(); preview(); });
form.addEventListener('submit', (e) => e.preventDefault());
const FORMATS = { pdf: [toPDF, 'application/pdf'], csv: [report.toCSV, 'text/csv'], json: [report.toJSON, 'application/json'], md: [report.toMarkdown, 'text/markdown'], html: [report.toHTML, 'text/html'] };
form.addEventListener('click', (e) => {
  const format = e.target.dataset.format;
  if (!format) return;
  if (format === 'print') return print();
  const [build, type] = FORMATS[format];
  download(`wordpress-seo-report.${format}`, build(make()), type);
  announce(`${format.toUpperCase()} report created.`);
});
preview();
