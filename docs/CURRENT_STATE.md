# Current State

## Implemented

- Astro static site with TypeScript, Markdown content collections, RSS, sitemap, and GitHub Pages deployment.
- Luthier token integration using public `@luthier/tokens` and `@luthier/themes` exports.
- Light, dark, and system theme modes with pre-paint theme application and local persistence.
- Accessible global theme select in the header.
- Primary navigation exists for the future full site. In minimal launch mode it is reduced to Work and About.
- Restrained personal-archive visual baseline: narrower measures, smaller display type, ruled rows, plain metadata, contextual grid texture, and compact footer.
- Canonical Studio routes replacing the old user-facing Life section.
- Static compatibility pages for existing `/life/*` URLs.
- Content collections for Work, Projects, Writing, Concerts, Books, Photography, Now, Papers, Articles, Library Talks, Learning Paths, Bookmarks, Collections, Ideas, Timeline, Albums, Artists, and Listening.
- Lab Notes as a writing type.
- Project categories through `projectType`.
- Search and Archive expanded across the public archive.
- Development-only design review route at `/dev/design-review/`.
- Production guard that rejects draft/review markers in built output.
- Minimal launch mode is enabled through `siteFeatures.minimalLaunch`.
- `docs/PORTFOLIO_ROADMAP.md` is the canonical next-steps document for future content and feature work.

## Minimal Launch Mode

The visible public launch surface is intentionally small:

- `/`, `/work/`, and `/about/` are the promoted public pages.
- Header navigation is reduced to Work and About.
- Footer is reduced to exactly `Built with Astro and Luthier.`.
- Contact links appear only once, below the homepage introduction: Email, GitHub, LinkedIn, and Twitter.
- RSS is not linked and emits no items.
- Search is not linked and redirects to `/` in production minimal output.
- Sitemap generation only promotes the homepage, Work, and About.
- Unfinished routes redirect to `/` in production minimal output.
- Redirect pages include canonical `/`, `noindex,nofollow`, static meta refresh, and a visible fallback homepage link.
- Hidden routes are excluded from navigation, footer navigation, homepage links, sitemap, RSS, search, and archive discovery surfaces.
- Deployment branch: `master`.
- Production URL: `https://hdidwania.github.io/`.

The minimal homepage is prepared for live deployment from repository and workflow evidence. Do not treat this document as proof that the production deployment has completed; verify GitHub Actions and the live URL after pushing.

Exact public homepage content:

- Name: Himansu Didwania.
- Current work: Founding Engineer at Sarvam AI working on speech synthesis, multilingual AI, and the path from research systems to production.
- Outside work: heavy music, fantasy, photography, and guitar.
- Links: Email, GitHub, LinkedIn, Twitter from site configuration.

Hidden from normal public discovery for this launch:

- Projects, Writing, Studio, Life, Library, Collections, Ideas, Timeline, Now, Uses, Principles, Archive, Search, and RSS.

The long-term architecture remains in source for later phases.
Writing is intended to integrate with Substack in the future, with the portfolio owning stable metadata, excerpts, curated indexes, and selected native notes.

## Canonical Routes Added

- `/studio/` and Studio subsections.
- `/library/` and Library subsections.
- `/collections/` and `/collections/[slug]/`.
- `/ideas/` and `/ideas/[slug]/`.
- `/timeline/`.
- `/writing/lab-notes/`.

## Compatibility Routes

Existing `/life/*` routes remain usable through static compatibility pages with canonical links, meta refresh, and visible fallback links when minimal launch mode is disabled. In production minimal launch output, they redirect to `/`.

## Real Content

- Legacy musings migrated from the old HTML site.
- Legacy profile facts, links, and `ml-from-scratch` project reference.
- Current Sarvam AI role from the brief.
- Verified public links for GitHub and LinkedIn.
- Timeline events for the site rebuild, legacy musings, and current Sarvam chapter.

## Unpublished Content

- Project, writing, studio, library, collection, idea, music, and lab-note source content remains in the repository for later phases.
- These routes are not part of the public minimal launch surface.
- About content is sourced from `content/about.md` and rendered publicly at `/about/`.
- Work content is sourced from `content/work.md` and rendered publicly at `/work/`.

## Draft-Only

Draft entries exist for lab notes, ideas, collections, library shelves, music entries, concerts, and reading placeholders. They do not build in production.

## Disabled

Minimal launch mode disables public exposure of most feature-flagged routes and modules by default.

## Known Limitations

- Search is lightweight client-side filtering.
- There is no automated contrast test yet.
- The design review route is generated only in development, but it is not a full Storybook.
- The Open Graph image is a simple Luthier-style social image at `/images/og-luthier.svg`.

## Recommended Next Editing Order

1. Read `docs/PORTFOLIO_ROADMAP.md`.
2. Build the first Work case study next, unless the roadmap backlog has been deliberately reprioritized.
3. Confirm GitHub Pages uses the Actions workflow and load `https://hdidwania.github.io/` after deployment.
4. Check light, dark, system, desktop, and mobile modes on production.
5. Fill or hide each direct route before linking it publicly.

## Luthier Proposals

Tracked in `docs/luthier-future-notes.md`.
