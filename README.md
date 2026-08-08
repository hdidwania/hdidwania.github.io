# Himansu Didwania Portfolio

Static personal portfolio for Himansu Didwania, built with Astro as the first real consuming implementation of Luthier.

## Stack

- Astro
- TypeScript
- Astro content collections
- Markdown content
- Vanilla CSS
- Luthier tokens and themes
- GitHub Pages

## Local Setup

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Astro.

## Commands

```bash
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm typecheck
pnpm test
pnpm format
```

## Luthier Integration

The site consumes Luthier from the sibling repository with local file dependencies:

- `@luthier/tokens`
- `@luthier/themes`

CSS is imported once in `src/styles/global.css`. The root layout sets `data-theme`, `data-theme-mode`, and `data-density="comfortable"`. Light, dark, and system theme modes are handled by a small app-local theme script and header control.

The Astro site does not use `@luthier/react` because the implementation target is Astro plus vanilla CSS.

## Content

Content lives in `src/content/`:

- `work`
- `projects`
- `writing`
- `concerts`
- `books`
- `photography`
- `now`
- `papers`
- `articles`
- `libraryTalks`
- `learningPaths`
- `bookmarks`
- `collections`
- `ideas`
- `timeline`
- `albums`
- `artists`
- `listening`

See `docs/CONTENT_GUIDE.md` for frontmatter and editorial policy.

## Continuing the Portfolio

Start with:

- `docs/CURRENT_STATE.md` for the current public surface, frozen content, hidden architecture, design state, and deployment state.
- `docs/PORTFOLIO_ROADMAP.md` for future content and feature work.
- `docs/PHASE_1_COMPLETE.md` for the Phase 1 historical checkpoint.
- `docs/luthier-future-notes.md` for reusable Luthier feedback from this implementation.

## Drafts and Visibility

Per-entry fields:

- `draft: true` builds only in development.
- `visibility: public` appears in listings, search, RSS, and normal navigation.
- `visibility: unlisted` builds by direct URL but is excluded from listings, search, RSS, and sitemap where practical.
- `visibility: hidden` is excluded from production output where practical.

Shared logic lives in `src/lib/content.ts`.

## Feature Flags

Feature flags live in `src/config/features.ts`. Navigation, homepage modules, and index surfaces use these flags so sections can be disabled before launch without leaving empty teasers.

## Development Review

Run the dev server and visit `/dev/design-review/` to inspect typography, themes, cards, rows, prose, galleries, draft states, and empty states. This route is excluded from production builds.

## Images

Do not add stock photography. Place selected personal images under `public/images/` with useful filenames, captions, and alt text. Placeholder slots are intentionally local and replaceable.

## Deployment

GitHub Actions deploys `dist/` to GitHub Pages on pushes to `master`, plus manual workflow dispatch. Because this is the `hdidwania.github.io` user-site repository, Astro uses `/` as the base path.

The workflow checks out `hdidwania/luthier-design-language` next to this repo, installs it, and builds `@luthier/tokens` plus `@luthier/themes` before installing this portfolio. That keeps the local `file:` dependencies and CSS exports available in CI. If that repository is private, add a repository secret named `LUTHIER_REPO_TOKEN` with read access to `hdidwania/luthier-design-language`.

Manual GitHub Pages setting: set the Pages source to GitHub Actions. Do not use "Deploy from a branch"; that path runs GitHub's Jekyll builder against the Astro source tree.

## Directory Structure

```text
src/
  components/
  config/
  content/
  data/
  layouts/
  lib/
  pages/
  styles/
docs/
public/
scripts/
```
