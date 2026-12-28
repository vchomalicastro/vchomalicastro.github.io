# vchomalicastro.github.io
My personal academic website.

The website is served as static HTML by GitHub Pages. Each section has its own crawlable URL and HTML file: `index.html` (Home), `physics/index.html`, `philosophy/index.html`, `mathematics/index.html`, `publications/index.html`, `about/index.html`, and `cv/index.html`.

Shared styles and interactive features are in `css/styles.css` and `js/site.js`. Navigation and the footer are repeated on each page; update all seven if changing either. Use root-relative URLs for internal links and assets. Keep `sitemap.xml` synchronized with canonical page URLs and public image references. The homepage redirects older `#physics`, `#cv/service`, and other legacy hash routes to their new URLs.

The original image files in `images/` are shared by all pages. Preserve their original resolution.

Google Search Console ownership is verified using the homepage meta tag; preserve that tag. The standard Google Analytics 4 stream uses `js/analytics.js` and `css/analytics.css` on every page. The tag only loads after the visitor explicitly allows analytics. `privacy/index.html` provides notice and preference controls; it is intentionally not indexed or included in the academic sitemap. If editing the navigation, footer, or analytics controls, update all eight HTML files.

## Mathematics problems

Each card lives in `mathematics/problems/` as a standalone `<article class="puzzle">…</article>` HTML snippet. The mathematics page loads the filenames in `mathematics/problems/index.json` from top to bottom. To add a problem, create its snippet and prepend its filename to `order`; the newest problem then appears first. The shared styles and the animations live in `css/styles.css` and `js/site.js`. Keep filenames lowercase with hyphens and `.html` extensions. The list is intentionally explicit because GitHub Pages cannot enumerate a folder from client-side JavaScript.
