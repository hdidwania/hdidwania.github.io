# Evolution Plan

## Current Architecture Summary

The current site is an Astro static site with TypeScript, Markdown content collections, Luthier token/theme dependencies, vanilla CSS, typed site configuration, feature flags, draft/visibility filtering, global layout components, GitHub Pages deployment, RSS, sitemap, archive, search, and migrated legacy musings.

The implementation is working and should be evolved in place. The existing public URLs for work, projects, writing, and migrated musings should remain stable.

## Proposed Changes

- Add light, dark, and system theme support using Luthier's existing token architecture.
- Replace user-facing Life navigation with Studio while preserving `/life/` compatibility pages.
- Add Library, Collections, Ideas, Timeline, and Lab Notes as first-class archive systems.
- Expand Music with static models for artists, albums, current listening, playlists, and equipment.
- Add project categories and improve Work around research themes.
- Upgrade homepage, archive, and search to represent a long-lived public archive.
- Add a development-only design review route.
- Update documentation to reflect the evolved information architecture.

## Route Changes

New canonical routes:

- `/studio/`
- `/studio/music/`
- `/studio/music/artists/`
- `/studio/music/albums/`
- `/studio/music/listening/`
- `/studio/music/concerts/`
- `/studio/music/guitar/`
- `/studio/music/playlists/`
- `/studio/music/equipment/`
- `/studio/photography/`
- `/studio/places/`
- `/studio/fitness/`
- `/studio/spaces/`
- `/studio/objects/`
- `/studio/systems/`
- `/library/`
- `/library/books/`
- `/library/papers/`
- `/library/articles/`
- `/library/talks/`
- `/library/learning-paths/`
- `/library/bookmarks/`
- `/collections/`
- `/collections/[slug]/`
- `/ideas/`
- `/ideas/[slug]/`
- `/timeline/`
- `/writing/lab-notes/`

Compatibility routes:

- `/life/` and existing `/life/*` routes become static compatibility pages that point to corresponding `/studio/*` routes with canonical links and meta refresh.

## Content-Schema Changes

- Add `lab-note` to writing types and optional lab-note fields.
- Add `projectType` to projects.
- Add collections for `ideas`, `timeline`, `collections`, `papers`, `articles`, `libraryTalks`, `learningPaths`, `bookmarks`, `albums`, `artists`, and `listening`.
- Expand `books` with Library-oriented fields.

## Theme Strategy

Luthier already defines dark and light token roles in `@luthier/tokens/css`. The portfolio will import token CSS and density CSS, set `data-theme`, and use a tiny inline script to apply persisted or system theme before paint.

The theme control will expose light, dark, and system choices with accessible labels. The default persisted value is absent, meaning system preference controls the first visit.

## Migration Strategy

- Keep existing content entries and URLs.
- Move canonical Life pages to Studio pages.
- Replace Life routes with compatibility pages.
- Update internal links to Studio.
- Keep existing books content as Library-compatible source material.

## Backward Compatibility

Static GitHub Pages cannot rely on server redirects, so compatibility pages will use canonical links, a meta refresh, and visible fallback links. This works without JavaScript.

## Risks

- Broad IA can become portal-like; homepage modules will stay editorial and compact.
- Draft placeholders can leak if visibility helpers regress; build guard will scan generated output.
- Theme persistence can flash if the inline script is delayed; it will run in the document head before CSS-dependent rendering.
- Luthier has no framework-neutral theme controller; the portfolio implementation should stay small and replaceable.

## Luthier Extensions Required

No Luthier repository mutation is required. Proposed future notes:

- Framework-neutral theme persistence helper.
- Static/Astro theme integration recipe.
- Non-React editorial archive primitives.
- Content index and collection preview patterns.

## Exact Implementation Order

1. Add `docs/EVOLUTION_PLAN.md`.
2. Extend feature flags and site navigation.
3. Add theme script/control and import both Luthier theme modes through token CSS.
4. Extend content schemas.
5. Add safe draft placeholder entries for Library, Collections, Ideas, Timeline, Music, and Lab Notes.
6. Add Studio canonical routes and Life compatibility pages.
7. Add Library, Collections, Ideas, Timeline, and Lab Notes routes.
8. Refine Projects, Work, homepage, search, and archive.
9. Add reusable primitives for index rows, resource rows, and redirect pages.
10. Add development-only design review route.
11. Update documentation.
12. Run build and fix issues.
