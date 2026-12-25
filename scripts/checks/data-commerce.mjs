export default {
woocommerce: `
Unique product titles|C|Duplicate titles make products hard to tell apart.|Name each product with type, brand and the distinguishing attribute.|Export products and look for repeats.|No two products share a title.|Using supplier codes as titles.|title
Original product descriptions|H|Copied supplier text appears on many shops.|Write what the buyer needs: use, size, material, care.|Search an exact sentence in quotes.|Text is your own.|Spinning supplier text.|helpful
Short description filled|L|It helps buyers decide near the buy button.|Add two or three factual lines.|Open product pages.|A clear summary on each product.|Repeating the title.|wooproducts
Unique product meta descriptions|M|Snippets help searchers choose.|Set a template and edit priority products.|View source.|Relevant description per product.|The same sentence on every product.|snippet
Readable product URLs|M|Short slugs are easier to share.|Edit slugs before publishing.|Open products.|Words, not IDs.|Changing slugs without redirects.|wooperma
Product permalink base chosen once|M|Changing the base breaks every product URL.|Set it early under Settings, Permalinks.|Settings, Permalinks.|A stable structure.|Switching bases on a live shop.|wooperma
Category pages have useful text|H|Category pages often match how people search.|Add a short introduction and helpful links.|Open top categories.|Original copy above or below the grid.|A long block of keywords.|ecom
Category structure is logical|H|Clear hierarchy helps visitors and crawlers.|Group products the way buyers think.|Review the menu and category tree.|No empty or overlapping categories.|One product in many near identical categories.|ecom
Product tags reviewed|M|Tag archives often duplicate categories.|Noindex or remove low value tags.|Products, Tags.|No thin tag pages indexed.|Creating a tag for every word.|noindex
Attributes used consistently|M|Messy attributes break filters and data.|Use global attributes with fixed terms.|Products, Attributes.|One spelling per value.|Red, red and RED as separate terms.|wooproducts
Variations have correct price and stock|C|Wrong data misleads buyers and feeds.|Complete each variation.|Select variations on the page.|Price, stock and image change correctly.|Variations with no price.|woovariable
Variation markup describes the group|M|ProductGroup describes variants together.|Use a plugin or theme that outputs ProductGroup where variants have their own URLs.|Rich Results Test.|Variants linked to one group.|Marking up variants the page does not offer.|variants
Product structured data present|H|It describes price and availability.|Rely on WooCommerce or your SEO plugin, not both.|Rich Results Test on a product.|One valid Product with Offer.|Duplicate Product entities from two plugins.|product
Offer price matches the page|C|Mismatched prices break policy.|Check sale dates, tax display and currency.|Compare markup with the visible price.|Identical values.|Markup showing a price without tax when the page includes it.|merchant
Availability is accurate|C|Showing in stock when sold out misleads.|Keep stock management accurate.|Compare markup with stock status.|Markup and page agree.|Cached pages showing old stock.|merchant
Only genuine reviews marked up|C|Fake or imported ratings violate policy.|Show reviews from real buyers on the page.|Compare markup with visible reviews.|Ratings in markup exist on the page.|Adding star markup with no reviews.|sdpolicy
Shipping information is clear|M|Buyers need cost and time before checkout.|Publish a shipping page and add shipping data where supported.|Open a product and find shipping details.|Cost and delivery time are findable.|Hiding costs until the last step.|merchant
Return policy published|M|It builds trust and can appear in results.|Publish the policy and add return markup if accurate.|Open the policy page.|A clear policy linked from products.|Markup that differs from the written policy.|returns
Filter URLs do not create crawl traps|H|Layered filters create endless combinations.|Block or canonicalise filter parameters deliberately.|Click filters and watch URLs.|Only chosen filter pages are crawlable.|Indexing every colour and size combination.|faceted
Sorting URLs canonicalise to the category|M|?orderby creates copies.|Keep the category as canonical.|View source on a sorted page.|Canonical without the sort parameter.|Self canonical on sorted copies.|canonical
Product pagination is crawlable|M|Later products need links.|Use numbered pages or load more with real URLs.|Open page 2 without JavaScript.|All products reachable.|Infinite scroll with no URLs.|pagination
Product sitemap is correct|H|It helps discovery of new products.|Include products and categories, exclude hidden items.|Open the sitemap.|Only live, indexable products.|Listing draft or hidden products.|sitemap
Temporarily out of stock pages stay live|M|Removing them loses the page's history.|Keep the page, say when it returns, link alternatives.|Open an out of stock product.|200 with a clear status.|Deleting and recreating the product.|ecom
Discontinued products handled|M|Dead products need a decision.|301 to a close replacement, or return 404 or 410.|Request discontinued URLs.|A relevant redirect or a proper error.|Redirecting all to the home page.|redirects
Cart, checkout and account are noindex|H|They have no search value.|Keep WooCommerce defaults or set noindex.|View source.|noindex on each.|Caching these pages.|noindex
Cart and checkout are not page cached|C|Caching can show one buyer's cart to another.|Exclude cart, checkout and account from cache.|Test with two browsers.|Each session sees its own cart.|Enabling cache-everything at the CDN.|woocache
Merchant Center data matches the site|M|Mismatches cause disapprovals.|Keep feed price, stock and identifiers in step.|Merchant Center diagnostics.|No mismatch errors.|Submitting invented identifiers.|mc
Related products link sensibly|L|Internal links help buyers and discovery.|Set upsells and related items on key products.|Open top products.|Useful related links.|Random related items.|links
Shop performance on product and category pages|H|Slow catalogue pages lose buyers.|Optimise images, queries and scripts.|Test a product and a category.|Good Core Web Vitals on templates.|Testing only the home page.|cwv
Duplicate products merged|M|Copies compete with each other.|Keep one and redirect the rest.|Search the catalogue for near identical items.|One page per product.|Publishing a copy for every category.|canonical
`,
structured: `
Organization or LocalBusiness described once|M|It states who runs the site.|Set details in the SEO plugin.|Rich Results Test on the home page.|One entity with name, URL and logo.|Different names across pages.|org
WebSite name set|L|It informs the site name in results.|Set site name in the SEO plugin.|View the JSON-LD.|WebSite with the correct name.|Keyword phrases as the site name.|sdintro
Breadcrumb markup matches visible trail|M|It describes page position.|Enable it with breadcrumbs.|Rich Results Test.|BreadcrumbList matching the page.|Markup with no visible trail.|breadcrumb
Article markup on posts|M|It describes headline, date and author.|Use the SEO plugin article type.|Rich Results Test on a post.|Valid Article or BlogPosting.|Using Article on product pages.|article
Author information is real|M|Readers and engines look for who wrote it.|Fill author profiles with true details.|Check the author in markup.|A real person or organisation.|Invented author names.|article
Markup describes visible content|C|Hidden or unrelated markup violates policy.|Mark up only what users can see.|Compare markup with the page.|Every claim is visible.|FAQ markup with no questions on the page.|sdpolicy
No invented ratings or prices|C|False data risks manual action.|Remove unsupported values.|Read the JSON-LD.|Only real values.|A default five star rating.|sdpolicy
One source of each entity|H|Duplicates conflict.|Disable overlapping theme or plugin markup.|Count Product or Article entities.|One per thing described.|Theme and SEO plugin both marking up.|sdintro
JSON-LD parses without errors|H|Broken JSON is ignored.|Fix commas, quotes and escaping.|Paste into the analyzer on this site.|No parse errors.|Editing JSON in the visual editor.|sdintro
LocalBusiness matches public details|M|Conflicting hours or address confuse.|Keep markup, site and profile the same.|Compare them.|Consistent details.|Marking a home address customers cannot visit.|local
Video markup where video is the point|L|It can help video discovery.|Add VideoObject with a thumbnail.|Rich Results Test.|Valid VideoObject.|Marking decorative background video.|video
Image URLs in markup are crawlable|L|Blocked images cannot be used.|Use public URLs.|Open the image URL.|200 response.|Relative or blocked URLs.|images
Required properties present for chosen feature|M|Missing ones remove eligibility.|Read the feature documentation.|Rich Results Test.|No missing required fields.|Assuming valid schema means a rich result.|sdintro
Deprecated types not relied on|L|Some rich results were retired or limited.|Check current documentation before adding.|Review types in use.|No effort spent on retired features.|Expecting FAQ rich results on a normal site.|sdpolicy
Structured data monitored|L|Templates change and break markup.|Check Search Console enhancement reports.|Enhancements reports.|No new errors.|Checking only at launch.|sc
`,
international: `
One URL per language|H|Each language needs its own address.|Use subfolders, subdomains or domains consistently.|Switch language and read the URL.|A distinct URL per version.|Changing language by cookie only.|intl
hreflang is reciprocal|H|One-way annotations are ignored.|Let WPML, Polylang or TranslatePress output pairs.|View source on both versions.|Each version lists itself and the others.|Pointing to redirected URLs.|hreflang
Valid language and region codes|M|Wrong codes are ignored.|Use ISO 639-1 and optional ISO 3166-1.|Read the hreflang values.|Codes such as en-GB.|Using en-UK.|hreflang
x-default provided where useful|L|It names a fallback page.|Point it to the selector or default version.|View source.|One x-default when needed.|Using it on every language.|hreflang
No forced redirect by IP|M|Crawlers may see only one version.|Offer a link to switch instead.|Browse from another region.|All versions stay reachable.|Auto redirecting all visitors.|intl
Translations are reviewed|M|Raw machine output reads poorly.|Have a person check important pages.|Read them.|Natural text including titles.|Translating body text but not metadata.|helpful
Google Business Profile accurate|H|It drives local listings.|Claim it and keep details current.|Search the business name.|Correct name, hours and category.|Adding keywords to the business name.|gbp
Name, address and phone consistent|M|Conflicts reduce trust.|Use the same details everywhere.|Compare site and profiles.|Identical details.|Different numbers per directory.|gbp
Location pages are distinct|M|Copied city pages are doorway pages.|Write real local information per location.|Compare the pages.|Each has unique substance.|Swapping only the city name.|spam
Currency and contact suit the region|L|Buyers need to know terms.|Show currency, shipping area and contact.|Open key pages.|Clear regional terms.|Showing one currency to all without saying.|ecom
`,
migration: `
Full backup taken and restore tested|C|A backup you cannot restore is not a backup.|Back up files and database, restore to staging.|Open the restored copy.|A working restore.|Keeping the only backup on the same server.|backups
URL inventory recorded|C|You cannot redirect URLs you did not list.|Export sitemap, crawl, analytics and Search Console URLs.|Compare the lists.|One complete list.|Using the sitemap alone.|move
Redirect map prepared|C|Each old URL needs a destination.|Map old to new one to one.|Spot check the map.|A target for every valuable URL.|Sending everything to the home page.|move
Staging blocked from search|C|Indexed staging pages compete with live.|Use a password.|Private window test.|Login required.|Launching with the password rule still on live.|noindex
Launch settings reviewed|C|Staging settings often follow to live.|Check noindex, robots.txt and canonical after launch.|View source and robots.txt.|No staging values.|Forgetting the Reading checkbox.|reading
Database URLs replaced safely|H|Old domain links remain in content.|Use a serialisation-aware search and replace.|Search for the old domain.|No old URLs.|A plain SQL replace that breaks widgets.|migrate
Redirects tested after launch|C|Untested redirects fail silently.|Run the old URL list against the new site.|Read statuses.|301 to a 200 page.|Using 302 for a permanent move.|redirects
Sitemap and Search Console updated|H|It speeds discovery of new URLs.|Submit the new sitemap and use Change of Address for domain moves.|Sitemaps report.|New sitemap read.|Removing the old property.|move
Analytics confirmed after launch|M|Lost tracking hides problems.|Check the tag on key templates.|Realtime report.|Visits recorded once.|Two tags counting twice.|ga
Traffic and errors monitored with rollback plan|H|Problems show in the weeks after.|Watch errors and clicks, keep the old site restorable.|Weekly review.|Issues found and fixed early.|Deleting the old host immediately.|move
`,
};
