# Minimal Launch Checklist

## Content

- [x] Name confirmed
- [x] Current title confirmed
- [x] Current-work sentence confirmed
- [x] Outside-work sentence confirmed
- [x] Email confirmed
- [x] GitHub confirmed
- [x] LinkedIn confirmed
- [x] Location omitted or confirmed
- [x] No confidential information
- [x] No scaffold language

## Visual

- [x] Light mode reviewed
- [x] Dark mode reviewed
- [x] System mode reviewed
- [x] Desktop reviewed
- [x] Mobile reviewed
- [x] Header compact with Work and About navigation
- [x] Theme control unobtrusive
- [x] Footer compact
- [x] No oversized blank space
- [x] No cards or product-style CTAs

## Technical

- [x] Type check passes
- [x] Production build passes
- [x] Draft guard passes
- [x] Hidden sections absent from navigation
- [x] Hidden sections absent from footer
- [x] Search does not expose drafts
- [x] RSS does not expose drafts
- [x] Sitemap reviewed
- [x] GitHub Pages workflow reviewed
- [x] Local links work
- [x] External links work
- [x] 404 works

Notes:

- GitHub returned HTTP 200.
- LinkedIn returned HTTP 999 to `HEAD`, which is LinkedIn's normal automated-request blocking behavior; the visible href matches the verified site configuration.
- Minimal-launch production output redirects unfinished routes to `/`, including nested detail routes.
- The production sitemap contains only `https://hdidwania.github.io/`, `https://hdidwania.github.io/work/`, and `https://hdidwania.github.io/about/`.
- RSS and search data contain no hidden entries.
- Footer output is exactly `Built with Astro and Luthier.`.
- Contact links appear once below the homepage introduction.
- About is public, indexable, rendered from `content/about.md`, and not included in RSS/search indexes.
- Work is public, indexable, rendered from `content/work.md`, and not included in RSS/search indexes.

## Deployment

- [ ] Changes committed
- [x] Default branch confirmed
- [ ] GitHub Pages source confirmed
- [ ] Production URL loaded
- [ ] Both themes checked in production
- [ ] Mobile production page checked

Notes:

- Current branch: `master`.
- Remote default branch: `origin/master`.
- GitHub Pages workflow triggers on pushes to `master` and supports manual dispatch.
- Production URL: `https://hdidwania.github.io/`.
