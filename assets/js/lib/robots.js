// Follows RFC 9309: the group for the most specific user agent applies, the longest rule wins, and Allow wins a tie.
export function parseRobots(source) {
  const groups = [], sitemaps = [], warnings = [];
  let group = null, lastWasAgent = false;
  String(source).slice(0, 512000).split(/\r\n|\r|\n/).forEach((raw, i) => {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) return;
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) return warnings.push(`Line ${i + 1}: not a "field: value" line.`);
    const field = m[1].toLowerCase(), value = m[2].trim();
    if (field === 'user-agent') {
      if (!lastWasAgent) groups.push(group = { agents: [], rules: [] });
      group.agents.push(value.toLowerCase());
      lastWasAgent = true;
      return;
    }
    if (field === 'sitemap') { sitemaps.push(value); if (!/^https?:\/\//i.test(value)) warnings.push(`Line ${i + 1}: Sitemap should be a full URL.`); return; }
    lastWasAgent = false;
    if (field === 'allow' || field === 'disallow') {
      if (!group) return warnings.push(`Line ${i + 1}: rule appears before any User-agent line and is ignored.`);
      if (value && !/^[/*]/.test(value)) warnings.push(`Line ${i + 1}: path should start with / or *.`);
      if (value) group.rules.push({ allow: field === 'allow', path: value, line: i + 1 });
    } else if (field === 'noindex') warnings.push(`Line ${i + 1}: Google does not support noindex in robots.txt.`);
    else if (field === 'crawl-delay') warnings.push(`Line ${i + 1}: Google ignores Crawl-delay.`);
    else warnings.push(`Line ${i + 1}: unknown field "${m[1]}".`);
  });
  return { groups, sitemaps, warnings };
}

// Wildcard matching without regular expressions, so a hostile rule cannot stall the page.
export function matches(pattern, path) {
  const anchored = pattern.endsWith('$');
  const parts = (anchored ? pattern.slice(0, -1) : pattern).split('*');
  if (!path.startsWith(parts[0])) return false;
  let at = parts[0].length;
  for (let i = 1; i < parts.length; i += 1) {
    const last = i === parts.length - 1;
    const next = anchored && last ? (path.endsWith(parts[i]) && path.length - parts[i].length >= at ? path.length - parts[i].length : -1) : path.indexOf(parts[i], at);
    if (next < 0) return false;
    at = next + parts[i].length;
  }
  return !anchored || at === path.length;
}

export function isAllowed(robots, agent, path) {
  const name = agent.toLowerCase();
  const tokens = robots.groups.flatMap((g) => g.agents).filter((a) => a !== '*' && name.startsWith(a)).sort((a, b) => b.length - a.length);
  const wanted = tokens[0] ?? '*';
  const rules = robots.groups.filter((g) => g.agents.includes(wanted)).flatMap((g) => g.rules);
  const hit = rules.filter((r) => matches(r.path, path)).sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))[0];
  return { allowed: hit ? hit.allow : true, rule: hit ?? null, group: rules.length ? wanted : '' };
}

export function wordpressNotes(robots) {
  const notes = [];
  const all = isAllowed(robots, 'Googlebot', '/');
  if (!all.allowed) notes.push('Googlebot is blocked from the home page. On a live site this is almost always a mistake.');
  if (!isAllowed(robots, 'Googlebot', '/wp-content/themes/x/style.css').allowed) notes.push('Theme files are blocked, so Google may not render pages correctly.');
  if (!isAllowed(robots, 'Googlebot', '/wp-admin/admin-ajax.php').allowed) notes.push('admin-ajax.php is blocked. WordPress allows it by default.');
  if (!robots.sitemaps.length) notes.push('No Sitemap line. Adding one helps crawlers find your sitemap.');
  return notes;
}
