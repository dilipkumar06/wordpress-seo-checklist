// Official documentation used by the checks. Keys are referenced from the data files.
const G = 'https://developers.google.com/search/docs/';
const W = 'https://wordpress.org/documentation/article/';
const D = 'https://developer.wordpress.org/advanced-administration/';
const WC = 'https://woocommerce.com/document/';
export default {
  start: `${G}fundamentals/seo-starter-guide`, crawl: `https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers`, robots: `${G}crawling-indexing/robots/intro`,
  robotsmeta: `${G}crawling-indexing/robots-meta-tag`, noindex: `${G}crawling-indexing/block-indexing`, canonical: `${G}crawling-indexing/consolidate-duplicate-urls`,
  sitemap: `${G}crawling-indexing/sitemaps/build-sitemap`, redirects: `${G}crawling-indexing/301-redirects`, status: `https://developers.google.com/crawling/docs/troubleshooting/http-status-codes`,
  links: `${G}crawling-indexing/links-crawlable`, urls: `${G}crawling-indexing/url-structure`, js: `${G}crawling-indexing/javascript/javascript-seo-basics`,
  mobile: `${G}crawling-indexing/mobile/mobile-sites-mobile-first-indexing`, move: `${G}crawling-indexing/site-move-with-url-changes`,
  title: `${G}appearance/title-link`, snippet: `${G}appearance/snippet`, images: `${G}appearance/google-images`, video: `${G}appearance/video`,
  sdintro: `${G}appearance/structured-data/intro-structured-data`, sdpolicy: `${G}appearance/structured-data/sd-policies`, product: `${G}appearance/structured-data/product`,
  merchant: `${G}appearance/structured-data/merchant-listing`, variants: `${G}appearance/structured-data/product-variants`, breadcrumb: `${G}appearance/structured-data/breadcrumb`,
  article: `${G}appearance/structured-data/article`, org: `${G}appearance/structured-data/organization`, local: `${G}appearance/structured-data/local-business`,
  returns: `${G}appearance/structured-data/return-policy`, spam: `${G}essentials/spam-policies`, helpful: `${G}fundamentals/creating-helpful-content`,
  pagination: `${G}specialty/ecommerce/pagination-and-incremental-page-loading`, ecom: `${G}specialty/ecommerce`, faceted: `https://developers.google.com/crawling/docs/faceted-navigation`,
  hreflang: `${G}specialty/international/localized-versions`, intl: `${G}specialty/international/managing-multi-regional-sites`,
  cwv: 'https://web.dev/articles/vitals', lcp: 'https://web.dev/articles/optimize-lcp', inp: 'https://web.dev/articles/optimize-inp', cls: 'https://web.dev/articles/optimize-cls',
  ttfb: 'https://web.dev/articles/optimize-ttfb', https: 'https://web.dev/articles/why-https-matters', alt: 'https://www.w3.org/WAI/tutorials/images/',
  og: 'https://ogp.me/', rfc: 'https://www.rfc-editor.org/rfc/rfc9309',
  sc: 'https://support.google.com/webmasters/answer/9008080', coverage: 'https://support.google.com/webmasters/answer/7440203', removals: 'https://support.google.com/webmasters/answer/9689846',
  cwvreport: 'https://support.google.com/webmasters/answer/9205520', security: 'https://support.google.com/webmasters/answer/9044101', ga: 'https://support.google.com/analytics/answer/9304153',
  keyevents: 'https://support.google.com/analytics/answer/9267568', ecommerce: 'https://developers.google.com/analytics/devguides/collection/ga4/ecommerce',
  gbp: 'https://support.google.com/business/answer/3038177', mc: 'https://support.google.com/merchants/answer/7052112',
  permalinks: `${W}customize-permalinks/`, reading: `${W}settings-reading-screen/`, discussion: `${W}settings-discussion-screen/`, general: `${W}settings-general-screen/`,
  media: `${W}media-library-screen/`, updates: 'https://wordpress.org/documentation/article/updating-wordpress/', sitehealth: `${W}site-health-screen/`,
  hardening: `${D}security/hardening/`, backups: `${D}security/backup/`, wphttps: `${D}security/https/`, optimize: `${D}performance/optimization/`, cron: 'https://developer.wordpress.org/plugins/cron/',
  debug: `${D}debug/debug-wordpress/`, migrate: `${D}upgrade/migrating/`,
  woo: `${WC}woocommerce-self-service-guide/`, wooproducts: `${WC}managing-products/`, woovariable: `${WC}variable-product/`, wooperma: `${WC}permalinks/`,
  wooinventory: `${WC}managing-products/`, woocache: 'https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/',
  yoast: 'https://yoast.com/help/', rankmath: 'https://rankmath.com/kb/', aioseo: 'https://aioseo.com/docs/', seopress: 'https://www.seopress.org/support/guides/',
};
