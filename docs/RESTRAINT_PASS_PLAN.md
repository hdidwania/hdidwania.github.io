# Restraint Pass Plan

## Current Visual Problems

- Display type is used too often and too large, making ordinary index pages feel like product launches.
- The body grid is persistent across the site, including prose-heavy pages where it competes with reading.
- Containers are broad by default, so pages feel like presentation canvases rather than personal documents.
- Cards, pills, CTA buttons, and raised surfaces make the site read as a polished product interface.
- Header and footer behave like product navigation and sitemap surfaces.
- Article pages spend too much vertical space before the body begins.
- Public placeholder copy still feels like scaffolding in some sections.

## Root Causes

- `PageIntro` has one large default style.
- Global `body` owns the grid treatment instead of layouts opting into it.
- `--site-max` and `--site-wide` are generous for a sparse personal archive.
- `ContentCard`, `TagList`, and `StatusBadge` are visually stronger than the content volume currently warrants.
- Footer uses the full footer nav from site config.
- Luthier guidance emphasizes compact rhythm but does not yet define a personal-site/document mode with upper bounds on display typography, card usage, and grid intensity.

## Exact Changes Planned

- Reduce global widths and section spacing.
- Make `PageIntro` compact by default, with explicit `feature` and `home` variants.
- Remove default body grid; add opt-in page grid variants through `BaseLayout`.
- Simplify header: no persistent tagline, smaller height, text navigation, understated active state.
- Replace segmented theme control with a quieter select control.
- Shrink footer to a compact personal footer with only core links.
- Make tags plain metadata text by default, not pills.
- Make status badges less pill-like and quieter.
- Make `ContentCard` default to a ruled preview rather than a filled card; use raised treatment only for `featured`.
- Redesign Home, Work, Writing index, Studio, and article pages around rows/lists and tighter copy.
- Tighten production guard for scaffold language.

## Components Affected

- `BaseLayout`
- `PageIntro`
- `SectionHeader`
- `SiteHeader`
- `ThemeControl`
- `SiteFooter`
- `ContentCard`
- `IndexRow`
- `TagList`
- `StatusBadge`
- `Gallery`
- `DraftBanner`

## Token Changes

No Luthier tokens will be changed. Portfolio-local layout variables will change:

- `--site-max`: narrower standard page width.
- `--site-wide`: narrower wide editorial width.
- `--site-prose`: slightly tighter reading width.
- New grid-background classes will be local and replace the global grid.

## Layout Changes

- Reading: 680-720px.
- Standard pages: 900-1040px.
- Wide editorial: only opt-in.
- Major section gaps become smaller.
- Article pages become grid-free and start content sooner.

## Theme Changes

- Light theme keeps parchment warmth with reduced grid visibility and slightly better text contrast.
- Dark theme keeps charcoal/studio character with fewer raised surfaces and no universal grid.
- Theme control becomes secondary and compact.

## Mobile Implications

- Page titles shrink earlier and avoid full-viewport hero behavior.
- Header wraps plainly, with theme control small enough not to dominate.
- Rows collapse before text gets cramped.
- Footer becomes a small list rather than columns.

## Luthier Conflicts or Ambiguities

- Luthier has compact scale tokens but no explicit display upper bounds for personal/editorial sites.
- Luthier allows grids and instrument-panel structure but does not say when pages should be document-like and grid-free.
- Luthier discourages SaaS cards, but reusable examples still make card-like composition tempting.
- Luthier lacks a “personal archive” density mode distinct from product workbenches and documentation showcases.

These are documented in `docs/luthier-future-notes.md`.

## Risks

- Reducing visual treatment may make placeholder-heavy pages feel sparse.
- Hiding Library from primary navigation reduces discoverability until content exists.
- Select-based theme control is quieter but less immediately expressive than segmented buttons.

## Verification Plan

- Run Astro check, production build, and production marker guard.
- Verify production excludes `/dev/design-review/`.
- Check local routes for Home, Work, Writing, one article, Studio, About, and design review.
- Use browser review for representative desktop/mobile widths where tooling allows.
