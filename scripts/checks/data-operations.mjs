export default {
performance: `
LCP within 2.5 seconds|C|It measures when main content appears.|Find the LCP element and speed its path.|Field data in Search Console or PageSpeed Insights.|75th percentile at or under 2.5 s.|Judging by one lab run.|lcp
INP within 200 milliseconds|C|It measures response to input.|Reduce long tasks and third party scripts.|Field data.|75th percentile at or under 200 ms.|Using Total Blocking Time as INP.|inp
CLS within 0.1|C|Shifting layouts cause mistakes.|Reserve space for images, ads and banners.|Field data.|75th percentile at or under 0.1.|Testing only the first screen.|cls
Core Web Vitals report reviewed|H|It groups problem URLs from real users.|Fix poor groups first.|Search Console.|No Poor URL groups.|Expecting instant change in a 28 day window.|cwvreport
Page caching enabled|H|Cached HTML is far faster than PHP rendering.|Use host or plugin page caching.|Check cache headers.|Repeat requests are served from cache.|Caching logged in or cart pages.|optimize
Browser caching for static files|M|Returning visitors reuse files.|Set long cache lifetimes for versioned assets.|Response headers.|Long max-age on assets.|No versioning, causing stale files.|optimize
Compression enabled|M|Text files transfer smaller.|Enable Brotli or gzip.|content-encoding header.|HTML, CSS and JS compressed.|Compressing images again.|ttfb
CDN used where visitors are far|L|Distance adds delay.|Add a CDN if the audience is wide.|Test from another region.|Lower latency.|Adding a CDN and two more cache layers.|ttfb
Images sized for display|H|Oversized images waste data.|Upload sensible sizes and keep srcset.|Compare natural and rendered size.|No large oversizing.|Uploading camera originals.|lcp
Modern image formats|M|WebP or AVIF are smaller.|Convert on upload.|Check image types.|Modern formats served.|Converting logos badly.|lcp
LCP image not lazy loaded|H|Lazy loading delays the main image.|Exclude it and give it high priority.|Inspect its attributes.|No loading="lazy" on LCP image.|A plugin that lazy loads everything.|lcp
Below the fold images lazy loaded|L|It saves initial bandwidth.|Keep WordPress native lazy loading.|Inspect images.|Offscreen images deferred.|Two lazy load scripts.|lcp
Image dimensions set|H|Missing sizes cause shifts.|Keep width and height attributes.|Inspect images.|Space is reserved.|CSS that overrides ratio.|cls
Fonts limited and swapped|M|Many font files delay text.|Use few weights and font-display swap.|Network panel.|Text visible quickly.|Loading whole icon fonts for two icons.|cls
Unused CSS and JavaScript reduced|M|Plugins load assets everywhere.|Load them only where needed, test carefully.|Coverage tool.|Less unused code.|Removing files that break checkout.|optimize
Render blocking resources reduced|M|They delay first paint.|Defer scripts and inline small critical CSS.|PageSpeed Insights.|Fewer blocking files.|Deferring jQuery that inline code needs.|lcp
Third party scripts audited|H|Tags and widgets block the main thread.|Remove what you do not use.|Network panel by domain.|Each script has a reason.|Keeping old tracking tags.|inp
Sliders and autoplay reduced|L|They add weight and movement.|Prefer a static hero.|Review the home page.|Main content is stable.|A multi slide hero above the fold.|lcp
Database tidied|L|Very large option and revision tables slow queries.|Back up, then clean revisions and expired transients.|Database size over time.|No uncontrolled growth.|Running cleanup with no backup.|optimize
Object cache on dynamic sites|L|Shops benefit from fewer queries.|Enable Redis or Memcached if the host offers it.|Site Health.|Persistent object cache active.|Enabling it without flushing after changes.|sitehealth
Heartbeat and admin load reasonable|L|Heavy admin requests strain small hosts.|Limit unnecessary frequent requests.|Server logs.|No excessive admin-ajax load.|Disabling features editors need.|optimize
Test product, post and landing templates|M|Each template performs differently.|Measure one of each.|PageSpeed Insights.|Results per template.|Testing only the home page.|cwv
Mobile results prioritised|M|Phones are slower.|Fix mobile findings first.|Mobile tab.|Mobile meets targets.|Celebrating desktop scores.|cwv
Performance changes tested before launch|H|Optimisation settings can break pages.|Change one setting at a time on staging.|Click through forms and checkout.|Nothing broken.|Turning on every option at once.|optimize
Performance rechecked after updates|L|Updates can regress speed.|Keep a baseline.|Compare results.|No unnoticed regression.|No record of earlier numbers.|cwv
`,
security: `
Automated off-site backups|C|Recovery depends on them.|Schedule files and database to another location.|Check the latest backup date.|Recent, restorable copies.|Storing backups only on the server.|backups
Restore tested|H|Untested backups fail when needed.|Restore to staging periodically.|Open the copy.|A working restore.|Never trying it.|backups
Strong unique passwords|C|Reused passwords are commonly attacked.|Use a password manager.|Review users.|No shared or weak passwords.|admin as a username with a simple password.|hardening
Two-factor login for administrators|H|It blocks stolen passwords.|Enable it with a trusted plugin or host.|Log in.|A second step is required.|No recovery codes saved.|hardening
Login attempts limited|M|Brute force adds load and risk.|Use host or plugin limits.|Test wrong passwords.|Temporary lockout.|Locking out your own office with no way back.|hardening
File editing disabled in dashboard|M|It stops quick code injection.|Set DISALLOW_FILE_EDIT.|Look for the editor menu.|No editor.|Assuming this replaces updates.|hardening
Correct file permissions|M|Writable files can be altered.|Follow the hardening guide.|Check permissions.|No world writable files.|Setting 777 to fix an upload error.|hardening
Trusted plugin sources only|C|Nulled plugins often carry malware.|Install from the directory or the vendor.|Review plugin origins.|All licensed sources.|Using pirated premium plugins.|hardening
Abandoned plugins replaced|H|No updates means no fixes.|Check last updated dates.|Plugin pages.|Maintained plugins.|Keeping one for a small feature.|hardening
Malware and file changes monitored|M|Early detection limits damage.|Enable scanning.|Read scan reports.|Alerts go to someone.|Installing and never reading alerts.|security
Database prefix and keys sound|L|Unique keys protect sessions.|Set real salts in wp-config.|Read the config.|No placeholder salts.|Publishing wp-config in a repository.|hardening
XML-RPC limited if unused|L|It can be abused.|Disable if no app needs it.|Request xmlrpc.php.|Blocked or restricted.|Breaking an app that uses it.|hardening
Contact forms protected from spam|M|Spam hides real enquiries.|Use a honeypot or verification.|Check submissions.|Little spam.|Verification that blocks real users.|hardening
Uptime monitoring|M|Outages affect visitors and crawling.|Use an external monitor.|Test an alert.|You hear about downtime.|Alerts to an unread inbox.|status
Maintenance schedule recorded|L|Regular checks catch drift.|Set weekly and monthly tasks.|Read the log.|Tasks done and dated.|Only fixing things after failure.|updates
`,
plugin: `
Setup wizard completed with real details|M|Defaults may be wrong.|Run the wizard and review each answer.|Plugin settings.|Correct site type and name.|Accepting every default.|start
Title templates set per post type|H|Good defaults cover new content.|Edit templates for posts, pages, products and terms.|Create a draft and preview.|Sensible titles.|Including the site name twice.|title
Description templates reviewed|L|Automatic text can be poor.|Use excerpts or leave empty.|View source.|No broken placeholders.|Visible variable names in results.|snippet
Index settings per content type|C|One switch can hide a section.|Review each post type and taxonomy.|Plugin search appearance.|Only intended types indexed.|Noindexing products by mistake.|robotsmeta
Sitemap settings match index settings|H|Listed URLs should be indexable.|Exclude noindex types.|Open the sitemap.|Consistent lists.|Including builder templates.|sitemap
Social settings filled|L|Previews need a default image.|Set the default sharing image.|Share a URL.|A correct preview.|No default image.|og
Schema settings chosen|M|Wrong entity type misdescribes you.|Pick organisation or person.|Rich Results Test.|Accurate entity.|Person on a company site.|org
Breadcrumbs enabled once|L|Two trails confuse.|Use theme or plugin output.|Open a page.|One breadcrumb.|Both enabled.|breadcrumb
Redirect module used with care|M|Unreviewed rules pile up.|Document redirects and remove chains.|Read the list.|Short, current list.|Redirecting URLs that are live.|redirects
Webmaster verification done once|L|Duplicate tags are unnecessary.|Verify by DNS where possible.|View source.|No conflicting tags.|Keeping former agency codes.|sc
Unused modules disabled|L|Extra features add load and confusion.|Turn off what you do not use.|Plugin modules.|Only needed modules.|Enabling everything.|optimize
Plugin migration verified|H|Switching plugins can lose metadata.|Import on staging and compare tags.|Compare source before and after.|Titles and canonicals preserved.|Deleting the old plugin before checking.|title
Content scores treated as hints|L|A green light is not a ranking measure.|Write for readers first.|Read the page.|Natural content.|Rewriting text to turn a score green.|helpful
Author and date archives configured|L|Plugin defaults may index thin archives.|Set them deliberately.|Plugin settings.|Intended behaviour.|Leaving date archives indexed.|noindex
RSS and llms style extras reviewed|L|Extra files should be intentional.|Check added files and footers.|Open the feed.|No unwanted additions.|Promotional text added to feeds.|start
`,
analytics: `
One analytics tag installed|H|Two tags inflate numbers.|Install through one method.|Tag Assistant.|One page view per load.|Plugin plus theme snippet.|ga
Consent handled as required|H|Laws differ on tracking consent.|Use a consent tool where needed.|Visit as a new user.|Tracking follows the choice.|Firing tags before consent where required.|ga
Key events defined|M|Page views do not show results.|Mark enquiries, sales and calls.|Trigger each once.|Events recorded.|Counting every click as a conversion.|keyevents
Ecommerce events on shops|M|Revenue needs purchase events.|Send GA4 ecommerce events.|Place a test order.|One purchase with value.|Counting the thank you page twice.|ecommerce
Internal traffic filtered|L|Your visits distort data.|Define internal traffic.|Realtime test.|Team visits excluded.|Filtering without testing.|ga
Search Console linked to Analytics|L|Queries and behaviour in one place.|Link the properties.|Admin links.|Linked.|Linking the wrong property.|sc
No personal data in URLs or events|C|It breaches policy and privacy.|Strip emails and names.|Review page URLs.|No personal data.|Email address in a thank you URL.|ga
Performance reviewed monthly|L|Trends show problems early.|Compare clicks, pages and queries.|Search Console Performance.|Written notes.|Reacting to one day.|sc
Data access limited|M|Former staff may still have access.|Review users.|Property access.|Only current people.|Shared logins.|ga
Baseline recorded before changes|M|Without it you cannot show effect.|Export key figures.|Saved file.|Dated baseline.|Claiming results with no before figure.|sc
`,
};
