# Site regression checks

The GitHub workflow runs on pull requests, pushes and manual runs. To run the
same checks from the repository root with Node 24:

```sh
npm --prefix .github/site-checks ci --ignore-scripts
cd .github/site-checks
npx --no-install playwright install chromium
npm test
```

The browser reads the checkout through Playwright request interception. It
doesn't crawl external destinations or contact the live domain; the site can
render normally while outside links and writes are isolated. The test also
works against a separate checkout with `node check.cjs /absolute/path/to/site`.
For sandboxes with an existing Chromium install, set `QS_CHROMIUM_PATH` to
that executable (the workflow uses Playwright's pinned revision).

Checks: internal rendered links and fragments, including valid journal article
deep links; first-party assets; duplicate IDs and document language; 320 px
horizontal overflow on every local HTML page; wheel keyboard activation, focus
transfer, Escape and focus restoration on each language at 320/1366 px; and
visible menu, language links, legal links, skip target, roadmap and demo fallback
without JavaScript. Failures are reported by route and cause a non-zero exit.
This verifies the static checkout, not release propagation or external services.
