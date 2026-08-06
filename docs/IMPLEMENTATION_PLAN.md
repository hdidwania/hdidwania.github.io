# Implementation Plan

## Current Portfolio State

The legacy site is a small static HTML/CSS site with two pages: `index.html` and `musings.html`. It contains a direct personal introduction, links for GitHub, LinkedIn, AI4Bharat, Skit.ai, Dreamscale AI, IIIT Hyderabad Robotics Research Center, the Cosmere wiki, and the email address `hdidwania1997@gmail.com`. The musings page contains three short dated entries from May and August 2022.

The legacy implementation uses non-semantic clickable `div` navigation, float-era layout instincts, brittle spacing, and page-specific CSS. The good material to preserve is the direct voice, black-and-white restraint, small gold selection detail, and the short intellectual musing format.

## Relevant Luthier Rules Discovered

Luthier v0.1.1 is consumption-ready and should be consumed from a separate app through public package exports. For this Astro site, the appropriate integration is `@luthier/tokens` and `@luthier/themes`; React components are intentionally not used because the portfolio brief asks for Astro, TypeScript, vanilla CSS, and minimal JavaScript.

Key design rules:

- Real applications live outside the Luthier monorepo.
- Use public CSS entrypoints such as `@luthier/tokens/css`, `@luthier/themes/light.css`, and `@luthier/themes/density.css`.
- Set theme and density on the root element.
- Prefer app-local components for portfolio routing, content models, and editorial layouts.
- Light mode should feel like parchment and ink, not sterile SaaS white.
- Typography should use compact UI scale, editorial warmth, and readable long-form prose.
- Avoid generic SaaS cards, glassmorphism, literal fantasy styling, heavy-metal cliches, and marketing-funnel composition.
- Preserve semantic HTML, keyboard access, visible focus, reduced-motion support, labels, and contrast.

## Architecture Selected

The rebuilt site will use Astro with TypeScript, static site generation, Astro content collections, Markdown for entries, and authored CSS layered on top of Luthier token/theme imports. The site will remain fully static for GitHub Pages and avoid client frameworks.

Luthier will be integrated as local file dependencies from the sibling repository:

- `@luthier/tokens`
- `@luthier/themes`

The site shell will set `data-theme="light"` and `data-density="comfortable"` by default because this portfolio is reading-heavy, with compact Luthier rhythm used in metadata and navigational surfaces.

## Planned Routes

- `/`
- `/work/`
- `/work/[slug]/`
- `/work/research/`
- `/work/publications/`
- `/work/talks/`
- `/work/open-source/`
- `/projects/`
- `/projects/[slug]/`
- `/projects/archive/`
- `/writing/`
- `/writing/[slug]/`
- `/writing/essays/`
- `/writing/technical-notes/`
- `/writing/musings/`
- `/writing/field-notes/`
- `/writing/reading-notes/`
- `/writing/tags/[tag]/`
- `/life/`
- `/life/music/`
- `/life/music/concerts/`
- `/life/music/guitar/`
- `/life/books/`
- `/life/photography/`
- `/life/places/`
- `/life/fitness/`
- `/life/spaces/`
- `/life/systems/`
- `/about/`
- `/now/`
- `/uses/`
- `/principles/`
- `/contact/`
- `/archive/`
- `/search/`
- `/colophon/`
- `/404.html`
- `/rss.xml`
- `/sitemap-index.xml`

## Content Models

Astro content collections will cover `work`, `projects`, `writing`, `concerts`, `books`, `photography`, and `now`. Shared fields include title, description, published or updated dates, draft state, feature state, visibility, tags, covers, and canonical URLs. Type-specific fields will model writing formats, project status, work confidentiality, concert status, and photography metadata.

Production listings, RSS, search, and generated paths will exclude drafts, hidden entries, and unlisted entries according to the central content visibility helpers.

## Component Model

Components will stay local to the Astro application. The initial reusable set will include:

- `BaseLayout`
- `SiteHeader`
- `SiteFooter`
- `PageIntro`
- `SectionHeader`
- `ContentCard`
- `StatusBadge`
- `TagList`
- `DraftBanner`
- `Prose`
- `Gallery`
- `Timeline`
- `EmptyState`

Not every requested component name needs a separate abstraction on day one; repeated behavior will be factored once it has a real use.

## Migration Strategy

Legacy content will be preserved in Git history and migrated into the new content architecture:

- The old about facts move into site copy and career timeline notes where they remain current or historically useful.
- The three musings become individual Markdown entries with original dates, links, and technical notation preserved.
- The old `ml-from-scratch` link becomes a project entry.
- A migration record will be added at `docs/LEGACY_MIGRATION.md`.

## GitHub Pages Strategy

This repository is the special user site repository `hdidwania.github.io`, so the production base path is `/`. Astro will be configured with `site: "https://hdidwania.github.io"` and no custom base. GitHub Actions will build the static site and deploy the generated `dist` artifact to Pages on pushes to the default branch and manual dispatch.

## Known Assumptions

- The production default branch remains `master` unless the repository is later renamed to `main`.
- Sarvam AI is the current professional chapter because the brief states that explicitly.
- Exact dates, metrics, confidential systems, publications, talks, and product claims are intentionally omitted until confirmed.
- Draft placeholders are useful in development but must not appear in production listings or generated paths.
- The first version should favor a coherent static foundation over rich client-side filtering.

## Proposed Luthier Extensions

Potential upstream notes will be tracked in `docs/luthier-future-notes.md`. Initial candidates:

- Portfolio-specific case-study header pattern.
- Editorial metadata block for long-form work and notes.
- Accessible placeholder image/contact-sheet primitive.
- A non-React consumption note for Astro/static sites.
