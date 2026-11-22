# Page views

A single lightweight script, [`js/pageview.js`](js/pageview.js), counts views of every page.
Counts are stored by [CountAPI](https://countapi.mileshilliard.com), a free public counter
service — no account, API key, database, server, or GitHub Action is involved. It is a
public HTTP API (served over a third-party CDN); you do not need a Cloudflare account or
any Cloudflare product on your side.

## Setup

Nothing to configure. The script is already loaded by one line in the `<head>` of every
HTML page:

```html
<script defer src="https://rinas.tech/js/pageview.js"></script>
```

Deploy the site to GitHub Pages as usual (push to `main`). That's it.

## How it works

- The page path is normalized (`?query`, `#fragment`, trailing slashes and `/index.html`
  are ignored) and encoded into a key such as `rinas_tech_pv_L2Jsb2dzL2Zvby5odG1s`.
- `GET https://countapi.mileshilliard.com/api/v1/hit/<key>` increments that page's counter.
- Bots, headless browsers, iframes, hidden tabs and non-production hosts are skipped.
  No personal data, cookies or identifiers are sent or stored.
- To read a count: `GET https://countapi.mileshilliard.com/api/v1/get/<key>`.
- To **display** a count on a page, add `<span data-pageviews></span>` anywhere in that
  page; the script fills it in. No element exists today, so nothing visible changes.

Adding a new page: give it the same one-line `<script>` tag in its `<head>`.
