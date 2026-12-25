# Contributing

Corrections and new checks are welcome.

1. [Open an issue](https://github.com/dilipkumar06/wordpress-seo-checklist/issues) that says what is wrong or missing.
2. Checks live in `scripts/checks/`, one line per check: title, priority (C, H, M or L), description, how to implement, how to verify, expected result, common mistake and a reference key from `refs.mjs`, separated by `|`.
3. Run `npm run build && npm test && npm run check` and commit the generated files.

Link an official source where there is one. Please do not add affiliate links or promises about rankings.
