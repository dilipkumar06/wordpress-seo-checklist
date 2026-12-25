import refs from './refs.mjs';
import technical from './data-technical.mjs';
import commerce from './data-commerce.mjs';
import content from './data-content.mjs';
import operations from './data-operations.mjs';

export const REVIEWED = '2026-12-25';
export const CATEGORIES = [
  ['technical', 'TEC', 'Technical SEO'], ['woocommerce', 'WOO', 'WooCommerce SEO'], ['onpage', 'ONP', 'On-page SEO'], ['crawling', 'CRW', 'Crawling and indexing'],
  ['performance', 'PERF', 'Performance and Core Web Vitals'], ['wordpress', 'WP', 'WordPress configuration'], ['structured', 'SD', 'Structured data'],
  ['security', 'SEC', 'Security and maintenance'], ['content', 'CON', 'Content optimization'], ['plugin', 'PLG', 'SEO plugin configuration'],
  ['international', 'INT', 'International and local SEO'], ['analytics', 'ANA', 'Analytics and tracking'], ['migration', 'MIG', 'Website migration'],
];
const PRIORITY = { C: 'Critical', H: 'High', M: 'Medium', L: 'Low' };
const data = { ...technical, ...commerce, ...content, ...operations };
// Which project setting a check depends on. Everything else always applies.
const applies = (category, n) => category === 'woocommerce' ? 'woo' : category === 'migration' ? 'migration'
  : category === 'international' ? (n <= 6 ? 'multilingual' : n <= 9 ? 'local' : 'all') : 'all';

export function allChecks() {
  return CATEGORIES.flatMap(([category, prefix]) => data[category].trim().split('\n').map((line, i) => {
    const [title, p, description, implement, verify, expected, mistake, ref] = line.split('|');
    return { id: `${prefix}-${String(i + 1).padStart(2, '0')}`, title, category, priority: PRIORITY[p], applies: applies(category, i + 1),
      description, implement, verify, expected, mistake, reference: refs[ref], reviewed: REVIEWED };
  }));
}
