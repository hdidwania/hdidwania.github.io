# Launch Checklist

Status: Historical planning document - see `docs/CURRENT_STATE.md` for the current implementation and `docs/MINIMAL_LAUNCH_CHECKLIST.md` for the Phase 1 launch checks.

## Required for Day 1

- Review homepage, About, Work, Projects, Writing, Studio, and Contact.
- Original Day 1 navigation target was Home, Work, Projects, Writing, Studio, and About unless another section had real content; final minimal launch navigation is Work and About.
- Decide which feature flags remain enabled.
- Verify dark, light, and system theme behavior.
- Confirm email address and current role wording.
- Review every public Work page for confidentiality.
- Confirm career timeline wording and dates.
- Confirm no production page exposes scaffold language such as "Date to confirm", "will be added after review", or "placeholder project page".
- Ensure Ideas are either draft or intentionally public.
- Run the production build.
- Set GitHub Pages source to GitHub Actions.

## Section Decisions

- Studio launch scope: music, photography, places, fitness, spaces, objects, systems.
- Library launch scope: books, papers, articles, talks, learning paths, bookmarks.
- Collections launch scope: public curated sets or empty polished shelf.
- Timeline launch scope: site/work/writing only until personal milestones are reviewed.
- Ideas privacy: draft by default.
- Footer scope: compact contact/archive links only, not a sitemap.
- Article scope: grid-free, narrow, and fast into body content.
- Mobile scope: verify header wrapping, theme select, row metadata, article title wrapping, and footer links.

## Recommended Soon After Launch

- Add real images with captions and alt text.
- Add one verified paper shelf or keep Library sparse.
- Add one public collection.
- Add browser-level theme tests.
- Add internal link checking.

## Optional Later

- Richer table of contents.
- Previous/next writing navigation.
- Static search index file.
- JSON-LD where facts are verified.
