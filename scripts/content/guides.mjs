// Plugin guidance. Menu names differ between versions and were not checked against a particular release.
// Each entry: [name, what it covers, steps, watch out for, official page]
export const SAFE = ['Take a restorable backup and work on staging first.', 'Change one setting, then check the home page, a post, a form and checkout.', 'Write down what you changed so you can switch it off again.', 'After going live, clear caches and test while logged out.'];

export const SEO = [
  ['Yoast SEO', 'Titles, descriptions, canonicals, XML sitemaps and schema.', ['Run the first-time configuration with real organisation or person details.', 'Set title templates and search visibility for each content type and taxonomy.', 'Open the sitemap index and confirm only wanted types are listed.'], 'Do not run another SEO plugin beside it. Content scores are hints only.', 'https://yoast.com/help/'],
  ['Rank Math', 'Titles, sitemaps, schema, redirections and optional modules.', ['Run the setup wizard and pick only the modules you need.', 'Review Titles and Meta for each post type and taxonomy.', 'If you use its redirect module, do not add a second redirect plugin.'], 'Imported settings from another plugin need checking page by page.', 'https://rankmath.com/kb/'],
  ['AIOSEO', 'Titles, sitemaps, social tags and schema.', ['Complete the wizard with the correct site type.', 'Review Search Appearance for each content type.', 'Check the generated sitemap URL and submit it.'], 'Some features depend on the paid version; check before planning around them.', 'https://aioseo.com/docs/'],
  ['SEOPress', 'Titles, sitemaps, social tags and indexing rules.', ['Set titles and metas per post type.', 'Enable the XML sitemap and choose included types.', 'Confirm only one plugin outputs canonicals.'], 'Deactivate the previous plugin only after comparing page source.', 'https://www.seopress.org/support/guides/'],
];

export const PERFORMANCE = [
  ['WP Rocket', 'Paid page caching and file optimisation.', ['Keep page caching on and note what is enabled by default.', 'Try one file optimisation option at a time.', 'Confirm cart, checkout and account pages are excluded.'], 'Delaying JavaScript can break menus, consent banners and payment buttons.', 'https://docs.wp-rocket.me/'],
  ['LiteSpeed Cache', 'Caching and optimisation; server-level caching needs a LiteSpeed server.', ['Check the host runs LiteSpeed before expecting page caching.', 'Enable cache, then test logged out.', 'Add image and CSS options one at a time.'], 'Aggressive CSS or JavaScript combining can break layouts.', 'https://docs.litespeedtech.com/lscache/lscwp/'],
  ['W3 Total Cache', 'Page, object, database and browser caching.', ['Start with page and browser caching only.', 'Add object or database caching only when the host supports it.', 'Purge after theme or plugin updates.'], 'Turning everything on often slows shared hosting.', 'https://wordpress.org/plugins/w3-total-cache/'],
  ['WP Super Cache', 'Simple static page caching.', ['Turn caching on with the simple delivery method first.', 'Exclude dynamic pages.', 'Check that logged-out visitors receive cached pages.'], 'It does not optimise CSS, JavaScript or images.', 'https://wordpress.org/plugins/wp-super-cache/'],
];

export const INTEGRATIONS = [
  ['WooCommerce', 'Shop pages, products and checkout.', ['Keep cart, checkout and account out of search and page caches.', 'Set the product permalink base once.', 'Check that only one source outputs Product markup.'], 'See the WooCommerce checklist category.', 'https://woocommerce.com/documentation/'],
  ['Elementor', 'Page builder.', ['Keep one H1 per page.', 'Remove unused widgets and addon packs.', 'Keep builder templates out of the sitemap.'], 'Deep nesting adds page weight.', 'https://elementor.com/help/'],
  ['Divi', 'Theme and builder.', ['Check heading levels in modules.', 'Review its performance options one at a time.', 'Keep library layouts out of search.'], 'Switching away later can leave shortcodes behind.', 'https://help.elegantthemes.com/'],
  ['Gutenberg (block editor)', 'The default WordPress editor.', ['Use heading blocks in order.', 'Fill alt text on image blocks.', 'Avoid unnecessary block plugins.'], 'Block plugins can each add their own CSS and scripts.', 'https://wordpress.org/documentation/article/wordpress-block-editor/'],
  ['Bricks', 'Theme-based builder.', ['Set semantic tags on containers and headings.', 'Keep templates out of search.', 'Test query loops for crawlable links.'], 'Custom elements default to generic tags.', 'https://academy.bricksbuilder.io/'],
  ['Site Kit by Google', 'Connects Search Console, Analytics and PageSpeed Insights.', ['Connect with an account that owns the property.', 'Make sure Analytics is not also added by the theme.', 'Review who has dashboard access.'], 'A second analytics tag double counts.', 'https://sitekit.withgoogle.com/documentation/'],
  ['WPML', 'Multilingual sites.', ['Pick one URL format for languages.', 'Translate titles, descriptions and slugs.', 'Check hreflang pairs in page source.'], 'Changing URL format later needs redirects.', 'https://wpml.org/documentation/'],
  ['Polylang', 'Multilingual sites.', ['Set languages and URL structure before publishing.', 'Link each translation to its original.', 'Check hreflang output.'], 'Untranslated taxonomies can create mixed-language archives.', 'https://wordpress.org/plugins/polylang/'],
  ['TranslatePress', 'Front-end translation.', ['Confirm each language has its own URL.', 'Translate metadata, not only body text.', 'Check hreflang output.'], 'Review automatic translations before publishing.', 'https://translatepress.com/docs/'],
  ['Redirection', 'Manages redirects and logs 404 errors.', ['Import or enter a one-to-one redirect map.', 'Test each rule.', 'Review the 404 log and limit log retention.'], 'Large logs grow the database.', 'https://redirection.me/support/'],
];
