# Current State

This is the canonical current-state snapshot for the portfolio.

## Phase

Phase 1 - Minimal public portfolio

Status: Complete and deployed

## Public Surface

The current public routes are defined by `minimalPublicPaths` in `src/config/features.ts` and promoted by the sitemap filter in `astro.config.mjs`:

- `/`
- `/about/`
- `/work/`

`siteFeatures.minimalLaunch` is `true`. In production minimal launch output, unfinished routes redirect to `/`, canonicalize to `/`, and are marked `noindex,nofollow`.

## Frozen Content

- `content/about.md` is frozen v1.
- `content/work.md` is frozen v1.

Future work should not casually rewrite these pages. They can be revised later when there is a concrete editorial reason, but new dimensions of the site should come before reopening Phase 1 copy.

## Hidden Architecture

The repository intentionally keeps broad architecture in source while hiding it from the public launch surface:

- Projects
- Writing
- Studio
- legacy Life compatibility routes
- Library
- Collections
- Ideas
- Timeline
- Now
- Uses
- Principles
- Contact
- Colophon
- Archive
- Search
- RSS
- Work shelves and case-study detail routes
- Studio music, photography, places, fitness, spaces, objects, and systems subsections
- Library shelves for books, papers, articles, talks, learning paths, and bookmarks

These sections are excluded from normal public discovery through navigation, footer navigation, homepage links, sitemap, RSS, search, and archive surfaces during minimal launch.

## Design State

- Restrained personal archive.
- Editorial rather than product-like.
- Light, dark, and system theme modes.
- Warm paper and ink light mode.
- Charcoal, brass, and studio-like dark mode.
- Compact text-first navigation with Work and About exposed.
- Compact footer reading exactly `Built with Astro and Luthier.`.
- Reduced display typography.
- Limited grid usage, with document pages using `grid="none"`.
- Limited cards; ruled rows, prose, metadata, and hierarchy are preferred.
- Document-first layouts for About and Work.

## Deployment

- GitHub Pages URL: `https://hdidwania.github.io/`.
- Repository: `https://github.com/hdidwania/hdidwania.github.io`.
- Deployment branch: `master`.
- Workflow: `.github/workflows/deploy.yml`, named `Deploy to GitHub Pages`.
- Trigger: pushes to `master` and manual `workflow_dispatch`.
- Hosting: GitHub Pages through Actions.
- Custom domain: none documented; current URL is the GitHub Pages user-site domain.
- Cost/dependencies: no hosting cost documented. CI checks out `hdidwania/luthier-design-language`, builds `@luthier/tokens` and `@luthier/themes`, then builds this Astro site. If that Luthier repository is private, CI requires `LUTHIER_REPO_TOKEN`.

## Known Limitations And Future Concerns

- No personal imagery is public yet.
- Work links may need maintenance as public release links change.
- About may eventually be shortened after real usage, especially the journey section.
- Hidden sections remain broad architectural shells until real content earns public exposure.
- No Substack integration yet.
- No custom domain yet.
- No analytics are configured.
- Search and archive exist in source but are not public during minimal launch.

## Canonical References

- Current state: `docs/CURRENT_STATE.md`.
- Future work: `docs/PORTFOLIO_ROADMAP.md`.
- Phase 1 checkpoint: `docs/PHASE_1_COMPLETE.md`.
- Luthier feedback: `docs/luthier-future-notes.md`.
