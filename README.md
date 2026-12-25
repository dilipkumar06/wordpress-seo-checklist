# WordPress SEO Toolkit

A free WordPress and WooCommerce SEO checklist that runs in your browser, part of **Dilip Kumar SEO Tools**: free, open-source tools for better website performance and search visibility.

**[Open the live app](https://dilipkumar06.github.io/wordpress-seo-checklist/)**

No account, no backend and no runtime dependencies.

![Home page](assets/images/screenshot-home.jpg)

## What it does

- 250 checks in 13 categories, each with steps, verification, expected result, common mistake and reference.
- Website projects that count only the checks that apply (shop, multilingual, local, migration).
- Status, priority, target date, evidence and notes for every check.
- Page analyzer for pasted HTML: title, description, canonical, robots, headings, images, links, social tags and JSON-LD.
- Sitemap analyzer with CSV export, and a robots.txt tester.
- Reports as PDF, CSV, JSON, Markdown, HTML or print.
- Guides for common SEO, caching and builder plugins.

| ![Checklist](assets/images/screenshot-checklist.jpg) | ![Projects](assets/images/screenshot-projects.jpg) |
|---|---|

## Run it

Needs Node.js 20 or later.

```bash
git clone https://github.com/dilipkumar06/wordpress-seo-checklist.git
cd wordpress-seo-checklist
npm run build
npm run serve
```

Then open http://localhost:4175/wordpress-seo-checklist/.

`npm test` runs the tests and `npm run check` checks links and page basics.

## Deploy

The live site uses GitHub Pages. In a fork, set Settings > Pages > Source to **GitHub Actions**. A push to `main` then builds and publishes the site. For another domain, build with `SITE_URL=https://example.com/ npm run build`.

## Limitations

- It does not fetch your website, so status codes, redirects and speed are not tested.
- The page analyzer reads only the HTML you provide.
- Checklist progress is your own record, not a Google score. Nothing here guarantees rankings or rich results.
- Data stays in one browser. Export a copy to back it up or move it.
- PDF reports show characters outside Latin-1 as `?`. Use HTML or Print for other scripts.
- Reference links show where to read more; check them again as platforms change.
- Plugin menu names differ between versions and were not checked against a specific release.
- There is no WordPress plugin, browser extension, or Search Console or Analytics connection.

## Short version

The original one-page checklist is in [docs/quick-checklist.md](docs/quick-checklist.md).

## Project

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [Changelog](CHANGELOG.md) · [MIT licence](LICENSE)

## Author and services

**Dilip Kumar**, SEO & Website Optimization Specialist, 6+ years in SEO. [LinkedIn](https://www.linkedin.com/in/dilipkumar06/) · [GitHub](https://github.com/dilipkumar06/)

Need help resolving WordPress SEO issues? Get professional assistance with technical SEO, WooCommerce and website optimization. [Discuss your project on LinkedIn](https://www.linkedin.com/in/dilipkumar06/). Stuck using the toolkit? [Open an issue](https://github.com/dilipkumar06/wordpress-seo-checklist/issues); that is free.

## Explore More Free SEO Tools

- [Core Web Vitals Toolkit](https://github.com/dilipkumar06/core-web-vitals-checklist) ([live app](https://dilipkumar06.github.io/core-web-vitals-checklist/)): test pages and work through performance checks.
- [Schema Markup Toolkit](https://github.com/dilipkumar06/schema-markup-templates) ([live app](https://dilipkumar06.github.io/schema-markup-templates/)): generate and validate JSON-LD.
