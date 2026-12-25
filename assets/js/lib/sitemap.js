import { decode } from './analyze.js';

export const LIMITS = { urls: 50000, bytes: 52428800 };

// A small well-formedness check: tags must nest and close. It is not a schema validator.
function wellFormed(xml) {
  const stack = [];
  for (const [, close, name, self] of xml.matchAll(/<(\/?)([A-Za-z_][\w:.-]*)(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/g)) {
    if (self) continue;
    if (!close) stack.push(name); else if (stack.pop() !== name) return `Closing tag </${name}> does not match.`;
  }
  if (stack.length) return `<${stack.at(-1)}> is never closed.`;
  if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(xml)) return 'An & is not escaped. Write it as &amp;.';
  return '';
}

export function parseSitemap(source, now = new Date()) {
  const xml = String(source).replace(/<!--[\s\S]*?-->/g, '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (m, t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')).trim();
  const errors = [], rows = [];
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) return { kind: '', rows, errors: ['Document type declarations are not allowed in a sitemap.'] };
  const root = xml.match(/<(?:\w+:)?(urlset|sitemapindex)[\s>]/)?.[1];
  if (!root) return { kind: '', rows, errors: ['No <urlset> or <sitemapindex> element found.'] };
  const bad = wellFormed(xml.replace(/<\?[\s\S]*?\?>/g, ''));
  if (bad) errors.push(bad);
  const item = root === 'urlset' ? 'url' : 'sitemap';
  const seen = new Set();
  for (const [, body] of xml.matchAll(new RegExp(`<${item}(?:\\s[^>]*)?>([\\s\\S]*?)</${item}>`, 'g'))) {
    const loc = decode(body.match(/<loc>([\s\S]*?)<\/loc>/)?.[1]?.trim() ?? '');
    const lastmod = body.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1]?.trim() ?? '';
    const issues = [];
    try { const u = new URL(loc); if (!/^https?:$/.test(u.protocol)) issues.push('not http or https'); else if (u.protocol === 'http:') issues.push('uses http'); if (u.hash) issues.push('contains a fragment'); } catch { issues.push(loc ? 'not an absolute URL' : 'missing <loc>'); }
    if (loc.length > 2048) issues.push('longer than 2,048 characters');
    if (loc && seen.has(loc)) issues.push('duplicate');
    seen.add(loc);
    if (lastmod) {
      if (!/^\d{4}(-\d{2}(-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?)?)?$/.test(lastmod) || Number.isNaN(Date.parse(lastmod))) issues.push('lastmod is not a W3C date');
      else if (Date.parse(lastmod) > now.getTime() + 86400000) issues.push('lastmod is in the future');
    }
    rows.push({ loc, lastmod, issues });
  }
  if (!rows.length) errors.push(`No <${item}> entries found.`);
  if (rows.length > LIMITS.urls) errors.push(`${rows.length} entries: the limit is 50,000 per file.`);
  if (new TextEncoder().encode(source).length > LIMITS.bytes) errors.push('The file is larger than 50 MB.');
  const hosts = new Set(rows.map((r) => { try { return new URL(r.loc).host; } catch { return ''; } }).filter(Boolean));
  if (hosts.size > 1) errors.push(`Entries use ${hosts.size} hostnames: ${[...hosts].slice(0, 4).join(', ')}.`);
  return { kind: root, rows, errors };
}
