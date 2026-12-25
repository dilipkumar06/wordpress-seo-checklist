// Reads page source as text. Nothing in it is executed or inserted into this page.
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const decode = (s) => String(s).replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
  if (e[0] !== '#') return ENT[e.toLowerCase()] ?? m;
  const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
  return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : m;
});

export function attributes(tag) {
  const out = {};
  for (const m of tag.replace(/^<[a-z0-9]+/i, '').replace(/\/?>$/, '').matchAll(/([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    out[m[1].toLowerCase()] ??= decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

const tags = (html, name) => (html.match(new RegExp(`<${name}(?=[\\s/>])(?:"[^"]*"|'[^']*'|[^'">])*>`, 'gi')) ?? []).map(attributes);
const inner = (html, name) => [...html.matchAll(new RegExp(`<${name}(?=[\\s>])[^>]*>([\\s\\S]*?)</${name}\\s*>`, 'gi'))].map((m) => decode(m[1].replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim());

export function analyze(source, pageUrl = '') {
  const jsonld = [];
  let html = String(source).slice(0, 3_000_000).replace(/<!--[\s\S]*?(-->|$)/g, ' ');
  html = html.replace(/<(script|style|template|noscript)(?=[\s>/])((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)(<\/\1\s*>|$)/gi, (m, tag, attrs, body) => {
    if (tag.toLowerCase() === 'script' && /application\/ld\+json/i.test(attrs)) jsonld.push(body.trim());
    return ' ';
  });
  const findings = [];
  const add = (level, area, message, evidence = '', fix = '') => findings.push({ level, area, message, evidence: String(evidence).slice(0, 200), fix });
  const meta = tags(html, 'meta'), links = tags(html, 'link');
  const metaBy = (key, value) => meta.filter((m) => m[key]?.toLowerCase() === value);

  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? html.replace(/<svg[\s\S]*?<\/svg>/gi, '');
  const titles = inner(head, 'title');
  if (!titles.length || !titles[0]) add('error', 'Title', 'No title tag.', '', 'Set a title in your SEO plugin or theme.');
  else {
    if (titles.length > 1) add('error', 'Title', 'More than one title tag.', titles.join(' | '), 'Find the theme or plugin printing the extra tag.');
    if (titles[0].length > 65) add('warning', 'Title', `Title is ${titles[0].length} characters and may be cut in results.`, titles[0], 'Put the important words first.');
    else add('ok', 'Title', `Title is ${titles[0].length} characters.`, titles[0]);
  }
  const desc = metaBy('name', 'description');
  if (!desc.length || !desc[0].content?.trim()) add('warning', 'Description', 'No meta description.', '', 'Write one for important pages.');
  else if (desc.length > 1) add('error', 'Description', 'More than one meta description.', '', 'Keep one SEO plugin.');
  else add(desc[0].content.length > 170 ? 'warning' : 'ok', 'Description', `Description is ${desc[0].content.length} characters.`, desc[0].content);

  const canon = links.filter((l) => l.rel?.toLowerCase() === 'canonical');
  if (!canon.length) add('warning', 'Canonical', 'No canonical tag.', '', 'Enable canonical output in your SEO plugin.');
  else if (canon.length > 1) add('error', 'Canonical', 'More than one canonical tag.', canon.map((c) => c.href).join(' '), 'Remove the duplicate source.');
  else if (!/^https?:\/\//i.test(canon[0].href ?? '')) add('error', 'Canonical', 'Canonical is not an absolute URL.', canon[0].href, 'Use the full address.');
  else add(pageUrl && canon[0].href !== pageUrl ? 'warning' : 'ok', 'Canonical', pageUrl && canon[0].href !== pageUrl ? 'Canonical differs from the page address you entered.' : 'One absolute canonical.', canon[0].href);

  const robots = [...metaBy('name', 'robots'), ...metaBy('name', 'googlebot')].map((m) => m.content ?? '').join(', ');
  if (/noindex|(^|[\s,])none([\s,]|$)/i.test(robots)) add('error', 'Robots', 'The page is set to noindex.', robots, 'Remove it if this page should appear in search.');
  else add('ok', 'Robots', robots ? 'Robots meta allows indexing.' : 'No robots meta tag, so indexing is allowed by default.', robots);

  const viewport = metaBy('name', 'viewport');
  add(viewport.length ? (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport[0].content) ? 'warning' : 'ok') : 'error', 'Mobile',
    viewport.length ? 'Viewport meta tag found.' : 'No viewport meta tag.', viewport[0]?.content);
  const lang = tags(html, 'html')[0]?.lang;
  add(lang ? 'ok' : 'warning', 'Language', lang ? `Language is set to ${lang}.` : 'The html tag has no lang attribute.', lang);

  const headings = [...html.matchAll(/<h([1-6])(?=[\s>])[^>]*>([\s\S]*?)<\/h\1\s*>/gi)].map((m) => ({ level: Number(m[1]), text: decode(m[2].replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim() }));
  const h1 = headings.filter((h) => h.level === 1);
  add(h1.length === 1 ? 'ok' : 'warning', 'Headings', h1.length === 1 ? 'One H1.' : `${h1.length} H1 headings.`, h1.map((h) => h.text).join(' | '));
  const skip = headings.find((h, i) => i && h.level > headings[i - 1].level + 1);
  if (skip) add('warning', 'Headings', `A heading level is skipped before H${skip.level}.`, skip.text);

  const images = tags(html, 'img');
  const noAlt = images.filter((i) => i.alt === undefined);
  add(noAlt.length ? 'warning' : 'ok', 'Images', `${images.length} images, ${noAlt.length} without an alt attribute.`, noAlt.slice(0, 3).map((i) => i.src).join(' '), noAlt.length ? 'Add alt text, or alt="" for decoration.' : '');
  const unsized = images.filter((i) => !i.width || !i.height).length;
  if (unsized) add('warning', 'Images', `${unsized} images have no width and height.`, '', 'Set both to avoid layout shift.');

  let internal = 0, external = 0, empty = 0, host = '';
  try { host = new URL(pageUrl || canon[0]?.href).host; } catch { /* unknown site */ }
  for (const a of tags(html, 'a')) {
    const href = a.href?.trim();
    if (!href || href === '#' || /^javascript:/i.test(href)) { empty += 1; continue; }
    if (/^(mailto:|tel:|#)/i.test(href)) continue;
    let other = false;
    if (/^(https?:)?\/\//i.test(href)) { try { other = new URL(href, 'https://x.invalid').host !== host; } catch { /* keep internal */ } }
    if (other) external += 1; else internal += 1;
  }
  add('info', 'Links', `${internal} internal and ${external} external links${host ? '' : ' (enter the page address to separate them accurately)'}.`);
  if (empty) add('warning', 'Links', `${empty} links have no real destination.`, '', 'Give each link a URL, or use a button.');

  const types = [];
  const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === 'object') { if (n['@type']) types.push(...[].concat(n['@type'])); Object.values(n).forEach(walk); } };
  jsonld.forEach((block, i) => { try { walk(JSON.parse(block)); } catch { add('error', 'Structured data', `JSON-LD block ${i + 1} does not parse.`, block.slice(0, 120), 'Fix the syntax or the plugin that writes it.'); } });
  add(jsonld.length ? 'ok' : 'info', 'Structured data', jsonld.length ? `${jsonld.length} JSON-LD blocks. Types: ${[...new Set(types)].join(', ') || 'none'}.` : 'No JSON-LD found. Microdata and RDFa are not read here.');

  const og = ['og:title', 'og:description', 'og:image'].filter((p) => !metaBy('property', p).length);
  add(og.length ? 'warning' : 'ok', 'Social', og.length ? `Missing ${og.join(', ')}.` : 'Open Graph title, description and image found.');
  if (!metaBy('name', 'twitter:card').length) add('info', 'Social', 'No twitter:card tag.');
  return { findings, headings };
}
