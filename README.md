# Kadena Tate (kadenatate.com) Static Site

The Kadena Tate brand site. Not the 50 Shades of Paid site, which is the separate 50sop-site repository at 50shadesofpaid.com. Colors and fonts follow the Visual Intelligence Standard, Version 1.1 (approved December 4, 2026): navy #0B1B31, gold #C9A457, Cormorant Garamond and Inter, wine and oxblood on buttons only.

Static HTML site for **kadenatate.com**, deployed via GitHub and Cloudflare Pages.

## Repo structure

```
50sop-light/  (repo root)
|-- index.html                            <- homepage, served at kadenatate.com/
|-- about.html
|-- blog.html
|-- canvases.html
|-- contact.html
|-- diagnostics.html
|-- legal.html
|-- mastermind.html
|-- media.html
|-- newsletter.html
|-- product-business-stress-test.html
|-- service-business-stress-test.html
|-- shop.html
|
|-- favicon.ico                           <- browser tab icon (K monogram, gold on midnight blue)
|-- favicon-96x96.png
|-- apple-touch-icon.png                  <- iPhone home screen icon
|-- web-app-manifest-192x192.png          <- Android home screen icon
|-- web-app-manifest-512x512.png
|-- site.webmanifest                      <- PWA manifest, branded as "Kadena Tate"
|
|-- Blog/                                 <- blog post content (posts.json)
|-- email-templates/                      <- GoHighLevel email templates (reference only, not served)
|
`-- README.md                             <- this file
```

All 13 HTML pages live at the repo root, alongside the favicon asset files.

## December 2026 refresh

Nine pages carry the December 2026 design and offers:

- `index.html`, `about.html`, `media.html`, `contact.html` (replaced)
- `work-with-me.html`, `testimonials.html` (new)
- `the-study.html`, `the-salon.html`, `the-advisory.html` (new sales pages, served at /the-study, /the-salon and /the-advisory)

Each of these pages is self-contained: its styles, scripts and pictures are inside the one file.

Current offers: The Study $2,500 (no call), The Salon $12,500 per founder (application and a call), The Advisory $35,000 (application and a call).

The Journal is the new writing section: `journal.html` (served at /journal) lists seven collections, and each of the 161 pieces is its own page in `journal/` (served at /journal/<name>). The Journal pages share one logo file, `images/kadena-tate-logo.png`. `sitemap-journal.xml` lists every Journal address. Carousel pictures for 58 Journal posts are in `images/journal/`: `<name>-full.jpg` is the square cover shown at the bottom of the post, and `<name>.jpg` is the picture shown when the post is shared. The other 103 posts name a share picture at `images/journal/<name>.png` that has not been made yet. The menu on the refreshed pages says Journal. The earlier blog is linked from the footer as Archive.

Not changed in the refresh: `blog.html`, `posts/`, `mastermind.html`, `canvases.html`, `diagnostics.html`, `newsletter.html`, `shop.html`, `legal.html` and the stress test pages. They still carry the earlier design. The new menu does not link to the mastermind, shop, diagnostics or stress test pages.

Redirects live in `_redirects`. The old mastermind address (/mastermind and /mastermind.html) now sends visitors to /the-salon. The `mastermind.html` file is kept in the repo for reference but is no longer shown.

Forms on the new pages open an email to support@kadenatate.com. They are not yet connected to Kit.

## Current state of the site

- Every page has a consistent nav and footer
- Both the nav and footer **Blog** link on every page points to `blog.html` (internal, same-window)
- No external `revenueremix.com` Blog references remain anywhere in the site
- All internal `.html` links have been audited and resolve to real files
- Favicon installed on every page: browser tabs, iPhone home screen, Android home screen, Windows taskbar

## Deployment

Cloudflare Pages is configured to deploy directly from this GitHub repo:

- **Build command:** (none — static site)
- **Build output directory:** `/` (root)
- **Branch:** `main`

Any commit pushed to `main` triggers an automatic redeploy. No build step required.

## What does NOT get deployed to the live site

- `email-templates/` — these HTML files live inside GoHighLevel's email builder, not on the website. They're kept here only as a backup reference copy.
- `README.md` — ignored by Cloudflare Pages.

## Paid / member-only content

Mastermind deliverables (the 9 canvas PDFs, etc.) are NOT stored in this repo. Anything in this repo is publicly accessible on the live site, so gated content belongs in a system that checks membership before serving files. The canvas PDFs are delivered through GoHighLevel's Memberships area.

## Future cleanup (optional)

- Image assets are currently embedded as base64 inside the HTML files. If a redesign happens, consider extracting them into an `images/` folder to reduce HTML file size.


## Growth Musings (December 6, 2026)

`blog.html` (the old listing page) was retired on December 6, 2026 once all 125 posts were rebuilt. `/blog` and `/blog.html` redirect to `/journal#growth-musings` through `_redirects`. The filter by growth model now lives on `journal.html`.


The 125 earlier posts in `posts/` are the eighth Journal collection, Growth Musings, listed on `journal.html` under `#growth-musings`. They keep their addresses, their carousels and their original 50 Shades of Paid design. At Kadena's direction they are dated one per day, January 1 to May 5, 2025, in the order of the POSTS list in `blog.html`. The footer no longer links to an Archive; `blog.html` (served at /blog) stays live as the browse-by-growth-model view and is linked from the collection heading. Planned, in batches: a drawn graphic and a short written piece at the top of each of these posts, in the original branding.
