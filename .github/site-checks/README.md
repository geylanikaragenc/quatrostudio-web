# Site regression checks

The GitHub workflow runs on pull requests, pushes and manual runs. To run the
same checks from the repository root with Node 24:

```sh
npm --prefix .github/site-checks ci --ignore-scripts
cd .github/site-checks
npx --no-install playwright install chromium
npm test
node journal-404.cjs
```

The browser reads the checkout through Playwright request interception. It
doesn't crawl external destinations or contact the live domain; the site can
render normally while outside links and writes are isolated. The test also
works against a separate checkout with `node check.cjs /absolute/path/to/site`.
For sandboxes with an existing Chromium install, set `QS_CHROMIUM_PATH` to
that executable (the workflow uses Playwright's pinned revision).

Checks: internal links, journal and wheel deep links, first-party assets and duplicate
IDs; every local HTML page at 320, 390 and 768 px; Cyber status badges and Berber
login logo at 4.5:1 contrast in both themes; TR/EN/DE navigation labels, document
languages, unique localized metadata, canonical links, switcher targets and
reciprocal hreflang for indexed page families; wheel keyboard activation, focus
transfer and Escape at 320/1366 px, and shareable URLs/history at 390 px; essential
links and content without JavaScript. The separate Journal/404 check exercises
dialog focus, close behavior and localized errors. Language checks cover fixed
navigation, duplicate metadata and route parity, not automated translation quality. Failures are reported by route and cause a non-zero exit.
This verifies the static checkout, not release propagation or external services.
