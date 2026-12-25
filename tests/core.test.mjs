import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { allChecks, CATEGORIES } from '../scripts/checks/index.mjs';
import * as store from '../assets/js/lib/store.js';
import { analyze } from '../assets/js/lib/analyze.js';
import { parseSitemap } from '../assets/js/lib/sitemap.js';
import { parseRobots, isAllowed, matches } from '../assets/js/lib/robots.js';
import * as report from '../assets/js/lib/report.js';
import { toPDF } from '../assets/js/lib/pdf.js';
import { AUTHOR, CREDIT, TOOLS } from '../assets/js/lib/author.js';

const checks = allChecks();

test('every check is complete and unique', () => {
  assert.equal(checks.length, 250);
  assert.equal(new Set(checks.map((c) => c.id)).size, checks.length);
  assert.equal(new Set(checks.map((c) => c.title)).size, checks.length);
  for (const c of checks) {
    for (const k of ['title', 'category', 'priority', 'applies', 'description', 'implement', 'verify', 'expected', 'mistake', 'reviewed']) assert.ok(c[k], `${c.id} ${k}`);
    assert.match(c.reference, /^https:\/\//, c.id);
  }
  assert.equal(CATEGORIES.length, 13);
});

test('progress counts only applicable checks', () => {
  const plain = store.cleanProject();
  const shop = store.cleanProject({ flags: { woo: true } });
  assert.equal(store.progress(checks, shop).total - store.progress(checks, plain).total, 30);
  const id = checks[0].id;
  const done = store.cleanProject({ items: { [id]: { status: 'passed' } } });
  assert.equal(store.progress(checks, done).done, 1);
  const na = store.cleanProject({ items: { [id]: { status: 'na' } } });
  assert.equal(store.progress(checks, na).total, store.progress(checks, plain).total - 1);
  assert.equal(store.progress(checks, store.cleanProject({ off: CATEGORIES.map(([c]) => c) })).total, 0);
});

test('stored and imported data is rebuilt safely', () => {
  const p = store.cleanProject({ id: '"><x', name: 'a'.repeat(200), type: 'evil', items: { __proto__x: {}, 'TEC-01': { status: 'nope', target: 'soon' } } });
  assert.match(p.id, /^p[a-z0-9]+$/);
  assert.equal(p.name.length, 80);
  assert.equal(p.type, store.SITE_TYPES[0]);
  assert.deepEqual(Object.keys(p.items), ['TEC-01']);
  assert.equal(p.items['TEC-01'].status, 'not-started');
  assert.equal(p.items['TEC-01'].target, '');
  const memory = new Map();
  const storage = { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) };
  const { state } = store.load(storage);
  state.brand.credit = false;
  assert.equal(store.save(state, storage), '');
  assert.equal(store.load(storage).state.brand.credit, false);
  memory.set(store.KEY, '{broken');
  assert.ok(store.load(storage).error);
});

test('page analyzer reports what is in the source', () => {
  const good = analyze('<html lang="en"><head><title>A page</title><meta name="description" content="About"><meta name="viewport" content="width=device-width"><link rel="canonical" href="https://a.test/p/"></head><body><h1>Hi</h1><img src="x" alt="" width="1" height="1"><a href="/x">x</a><a href="https://b.test/">b</a><script type="application/ld+json">{"@type":"Article"}</script></body></html>', 'https://a.test/p/');
  assert.equal(good.findings.filter((f) => f.level === 'error').length, 0);
  assert.ok(good.findings.some((f) => f.message.includes('1 internal and 1 external')));
  assert.ok(good.findings.some((f) => f.message.includes('Article')));
  const bad = analyze('<head><meta name="robots" content="noindex,follow"><!-- <title>hidden</title> --></head><body><img src="a.png"><script>"<title>x</title>"</script><script type="application/ld+json">{oops}</script></body>');
  const text = bad.findings.map((f) => f.message).join(' ');
  for (const part of ['No title tag', 'noindex', '1 without an alt', 'does not parse', 'No viewport']) assert.ok(text.includes(part), part);
  assert.ok(analyze('<'.repeat(20000) + 'a x="'.repeat(20000)).findings.length);
});

test('sitemap parsing', () => {
  const r = parseSitemap('<?xml version="1.0"?><urlset xmlns="x"><url><loc>https://a.test/?a=1&amp;b=2</loc><lastmod>2026-01-02</lastmod></url><url><loc>https://a.test/?a=1&amp;b=2</loc><lastmod>02/01/2026</lastmod></url><url><loc>/rel</loc></url></urlset>');
  assert.equal(r.rows.length, 3);
  assert.equal(r.rows[0].loc, 'https://a.test/?a=1&b=2');
  assert.deepEqual(r.rows[0].issues, []);
  assert.deepEqual(r.rows[1].issues, ['duplicate', 'lastmod is not a W3C date']);
  assert.ok(r.rows[2].issues.includes('not an absolute URL'));
  assert.equal(parseSitemap('<sitemapindex><sitemap><loc>https://a.test/s.xml</loc></sitemap></sitemapindex>').kind, 'sitemapindex');
  assert.ok(parseSitemap('<urlset><url><loc>https://a.test/</url></urlset>').errors.length);
  assert.ok(parseSitemap('<!DOCTYPE x [<!ENTITY a "b">]><urlset></urlset>').errors[0].includes('not allowed'));
});

test('robots.txt matching', () => {
  const r = parseRobots('User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\nDisallow: /*?s=\nDisallow: /*.pdf$\n\nUser-agent: Googlebot\nDisallow: /private/\nSitemap: https://a.test/s.xml\nNoindex: /x');
  assert.equal(isAllowed(r, 'Bingbot', '/wp-admin/x').allowed, false);
  assert.equal(isAllowed(r, 'Bingbot', '/wp-admin/admin-ajax.php').allowed, true);
  assert.equal(isAllowed(r, 'Bingbot', '/?s=shoes').allowed, false);
  assert.equal(isAllowed(r, 'Bingbot', '/a.pdf').allowed, false);
  assert.equal(isAllowed(r, 'Bingbot', '/a.pdf?v=1').allowed, true);
  assert.equal(isAllowed(r, 'Googlebot', '/wp-admin/x').allowed, true);
  assert.equal(isAllowed(r, 'Googlebot-Image', '/private/').allowed, false);
  assert.equal(r.warnings.length, 1);
  assert.equal(matches('/*a*a*a*a*a*a*a*b', `/${'a'.repeat(5000)}`), false);
});

test('reports escape input, group by status and make attribution optional', () => {
  const project = store.cleanProject({ name: '<img src=x>', items: { 'TEC-01': { status: 'failed', evidence: '=HYPERLINK("x")' }, 'TEC-02': { status: 'passed' } } });
  const plain = report.build({ checks, project });
  assert.equal(plain.sections.find((s) => s.title === 'Failed checks').rows.length, 1);
  assert.ok(!report.toHTML(plain).includes('<img src=x>'));
  assert.ok(report.toCSV(plain).includes("'=HYPERLINK"));
  const render = (r) => [report.toHTML(r), report.toMarkdown(r), report.toCSV(r), report.toJSON(r), new TextDecoder().decode(toPDF(r))];
  for (const out of render({ ...plain, credit: { text: CREDIT, url: 'https://example.com/' } })) assert.ok(out.includes('open-source SEO Toolkit'));
  for (const out of render(plain)) assert.ok(!out.includes('open-source SEO Toolkit'));
});

test('author details are consistent', () => {
  assert.equal(AUTHOR.linkedin, 'https://www.linkedin.com/in/dilipkumar06/');
  assert.equal(TOOLS.length, 3);
});

test('the enquiry form cannot be submitted before its script runs', () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  assert.match(read('pages/enquiry.html'), /<button type="submit" disabled>/);
  assert.match(read('assets/js/pages/enquiry.js'), /disabled = false/);
});

test('project settings cannot be edited before the saved ones load', () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  assert.match(read('pages/projects.html'), /<fieldset id="fields" disabled>/);
  assert.match(read('assets/js/pages/projects.js'), /#fields'\).disabled = false/);
});
