export default {
onpage: `
Unique title on every indexable page|C|Titles are the main link text in results.|Set templates and edit important pages.|Crawl and group titles.|No duplicates.|One title for all archive pages.|title
Title describes the page|H|Vague titles get fewer clicks.|Lead with the topic in plain words.|Read titles in the sitemap.|Each title fits its page.|Repeating keywords.|title
Meta description written for key pages|M|It can be used as the snippet.|Summarise the page honestly.|View source.|A specific description.|Duplicating it site wide.|snippet
One main heading per page|M|A clear H1 states the topic.|Use one H1 and check theme output.|Run the analyzer.|One H1.|Logo wrapped in H1 on every page.|start
Headings are in order|L|Structure helps reading and assistive tools.|Use H2 and H3 for sections.|Run the analyzer.|No skipped levels without reason.|Choosing headings for font size.|alt
Informative images have alt text|M|Alt text serves screen readers and image search.|Describe the content or function.|Run the analyzer.|Meaningful alt text.|Stuffing keywords into alt.|alt
Decorative images have empty alt|L|Screen readers should skip them.|Use alt="".|Inspect them.|Empty alt on decoration.|Omitting the attribute.|alt
Descriptive link text|M|Link text explains the destination.|Replace click here with the topic.|Read links out of context.|Links make sense alone.|Every link saying read more.|links
Internal links to related pages|H|They guide visitors and crawlers.|Link from strong pages to priority pages.|Check inbound links.|Priority pages well linked.|Automatic links on every keyword.|links
External links are honest|L|Paid links need qualification.|Use rel sponsored or ugc where it applies.|Review paid and user links.|Correct rel values.|Selling followed links.|spam
Short descriptive slugs|L|Readable URLs help people.|Edit the slug before publishing.|Read URLs.|A few clear words.|Full sentences as slugs.|urls
Open Graph tags set|L|They control social previews.|Enable social tags in the SEO plugin.|Run the analyzer.|Title, description and image.|A missing or tiny image.|og
Featured image on posts|L|Used in archives and previews.|Set one per post.|Open the blog list.|Every post has an image.|Using the same stock image.|images
Images near relevant text|L|Context helps understanding.|Place images beside the text they illustrate.|Read the page.|Relevant placement.|A gallery with no text.|images
Important text is not inside images|M|Text in images is hard to read and index.|Use real text.|Inspect banners.|Key message is selectable text.|Hero headlines as pictures.|images
Contact details easy to find|M|Visitors need to reach you.|Link contact from header or footer.|Open any page.|One click to contact.|A form as the only option with no confirmation.|start
About page explains who you are|M|It builds trust.|State who, what and why with real facts.|Read it.|Clear ownership.|Stock text.|helpful
Page answers the main question early|M|Readers leave if the answer is buried.|Put the answer near the top.|Read the first screen.|The topic is addressed at once.|A long generic introduction.|helpful
Tables and lists used for comparisons|L|They are easier to scan.|Format data as tables or lists.|Read the page.|Scannable structure.|Screenshots of tables.|helpful
No intrusive popups on entry|M|They block content on phones.|Delay and keep popups small, or remove them.|Visit on a phone.|Content visible on arrival.|Full screen popup on load.|mobile
Readable text size and contrast|M|Hard to read text loses visitors.|Use a legible size and strong contrast.|Check on a phone.|Comfortable reading.|Light grey small text.|alt
Forms have labels|M|Placeholders disappear and confuse.|Label every field.|Inspect forms.|Visible or associated labels.|Placeholder only fields.|alt
Calls to action are clear|L|Visitors need a next step.|State the action plainly.|Review key pages.|One obvious primary action.|Several competing buttons.|helpful
Dates are honest|L|Changing dates without changes misleads.|Show updated date only after real edits.|Compare history.|Accurate dates.|Bumping dates monthly.|helpful
Titles and H1 agree|L|A mismatch confuses visitors from results.|Keep the same topic in both.|Run the analyzer.|Consistent wording.|Clickbait title over a different page.|title
`,
content: `
Each page has a clear purpose|H|Unfocused pages serve nobody well.|Decide the audience and question first.|Review top pages.|One main purpose.|Targeting many intents on one page.|helpful
Content shows first-hand knowledge|M|Original experience is useful to readers.|Add examples, photos and steps you have done.|Read the page.|Something not found elsewhere.|Rewriting the top results.|helpful
No mass produced thin pages|C|Scaled low value content breaks spam policy.|Publish only pages worth reading.|Review page batches.|No filler pages.|Generating hundreds of near copies.|spam
No copied content|C|Scraped text adds nothing.|Write your own or quote with credit.|Search exact sentences.|Original text.|Copying manufacturer or competitor text.|spam
No keyword stuffing|H|Repetition reads badly and breaks policy.|Write for readers.|Read aloud.|Natural wording.|Lists of cities or keywords in footers.|spam
Topics do not compete internally|M|Near identical pages split attention.|Merge or differentiate them.|Search site: for the topic.|One strong page per topic.|A new post for each keyword variation.|canonical
Outdated content reviewed|M|Old facts harm trust.|Update, merge or remove.|Review pages with falling traffic.|Current information.|Deleting without redirects.|helpful
Claims are supported|M|Unsupported figures mislead.|Link sources for facts.|Check figures.|Sources for key claims.|Invented statistics.|helpful
Affiliate and sponsored content disclosed|M|Readers should know about payment.|State it near the content.|Read the page.|Clear disclosure.|Hidden disclosure at the bottom.|spam
Spelling and grammar checked|L|Errors reduce trust.|Proofread important pages.|Read them.|Clean text.|Publishing unedited drafts.|helpful
Duplicate intros and boilerplate reduced|L|Repeated blocks dilute pages.|Keep shared text short.|Compare pages.|Mostly unique content.|A long company paragraph on every page.|helpful
Videos and images are original or licensed|M|Unlicensed media is a legal risk.|Record the source of each asset.|Check the library.|Rights known.|Using images from search results.|images
Downloadable files are useful and current|L|Old PDFs outrank current pages.|Update or noindex them.|Search filetype:pdf on your site.|No stale documents.|Leaving old price lists online.|robotsmeta
Comments add value or are closed|L|Spam and empty comments clutter pages.|Moderate or disable.|Read posts.|Useful discussion only.|Leaving thousands of pending spam.|discussion
Content plan follows real questions|L|Real queries show what to write.|Use Search Console queries and customer questions.|Compare plan with queries.|Topics people ask about.|Choosing topics by volume alone.|start
`,
};
