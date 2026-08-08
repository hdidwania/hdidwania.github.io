# Phase 1 Complete

This is a historical checkpoint, not a living document.

## Original Goal

Phase 1 set out to make the portfolio publicly usable without waiting for the full archive architecture to be finished. The goal was a small, accurate, public-safe site that could stand on its own.

## What Shipped

- Minimal homepage at `/`.
- About page at `/about/`, sourced from `content/about.md`.
- Work page at `/work/`, sourced from `content/work.md`.
- Light, dark, and system theme modes.
- Compact header with Work and About.
- Compact footer.
- GitHub Pages deployment through Actions on `master`.
- Production guardrails for scaffold language and hidden-route redirects.

## What Was Intentionally Cut

- Projects.
- Writing.
- Studio.
- Library.
- Collections.
- Ideas.
- Timeline.
- Uses.
- Principles.
- Unified Archive.
- Search.
- RSS discovery.
- Personal imagery.
- Substack integration.
- Detailed Work case studies.

Hiding incomplete sections was better than publishing "Coming soon" surfaces.

## Key Design Decisions

- The initial architecture became much broader than the launch surface.
- Early design became too maximal and product-like.
- Reducing typography, cards, grids, footer complexity, and navigation complexity improved the personal character.
- About and Work use document-first layouts with no visible page grid.
- The site should feel like a restrained personal archive, not a product launch.

## Key Content Decisions

- About and Work needed distinct editorial jobs.
- About became narrative and personal.
- Work became technical and scannable.
- `content/about.md` is frozen v1.
- `content/work.md` is frozen v1.
- Real content should shape future layouts.
- Images should be added gradually, only when real images are selected.
- Architecture should not dictate which sections become public.

## Lessons Learned

- A broad information architecture is useful in source but risky in public before content exists.
- Minimal launch mode helped keep the public surface honest.
- Personal sites benefit from text-first navigation, compact footers, plain links, and restrained current-page states.
- Cards and grids need semantic purpose; they should not be default containers for editorial content.
- Large display type can quickly make a personal archive feel like a product launch page.
- Luthier should disappear enough that the content remains the dominant identity.

## Explicitly Deferred

- First public Project, likely Luthier.
- Studio foundation for Music and Reading.
- First curated photographs.
- First Substack essay.
- Writing index connected to Substack.
- First detailed Work case study.
- Richer project pages.
- Concert archive.
- Photography collections.
- Selected reading notes.
- Deeper Studio material.
- Custom domain.

## Do Not Reopen Casually

- Do not casually rewrite About.
- Do not casually rewrite Work.
- Do not expose hidden routes just because route files exist.
- Do not add stock imagery.
- Do not expand navigation until public content earns it.
- Do not turn the homepage into a dashboard.
- Do not maintain multiple competing current-state or roadmap documents.

Phase 1 is frozen. Future work should add new dimensions to the site before revisiting existing pages.
