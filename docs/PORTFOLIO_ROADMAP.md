# Portfolio Roadmap

This is the canonical future-work document for the portfolio. Use it when returning to the project after Phase 1.

## When I Return To This Project

1. Read `docs/CURRENT_STATE.md`.
2. Read this roadmap.
3. Do not expand architecture.
4. Build one complete content slice.
5. Keep unfinished routes hidden.
6. Update this document after publishing.

## Current Public State

- Production URL: `https://hdidwania.github.io/`.
- Deployment branch: `master`.
- Hosting provider: GitHub Pages through GitHub Actions.
- Current public routes: `/`, `/about/`, and `/work/`.
- Current launch mode: `siteFeatures.minimalLaunch` is `true`.
- Current visible homepage subtitle: `Speech · Systems · AI`.
- Current visible introduction: `I’m Himansu Didwania, a Founding Engineer at Sarvam AI. I work on speech synthesis, multilingual AI, and the path from research systems to production.`
- Current visible outside-work copy: `Outside work, I spend time with heavy music, fantasy, photography, and guitar.`
- Visible social links: Email, GitHub, LinkedIn, Twitter.
- Theme support: light, dark, and system modes with persisted preference.
- Hidden route behavior: in production minimal launch output, routes outside `/`, `/about/`, and `/work/` redirect to `/` with canonical `/`, `noindex,nofollow`, static meta refresh, and a visible fallback homepage link.
- Deliberately not public: Projects, Writing, Studio, Life compatibility pages, Library, Collections, Ideas, Timeline, Now, Uses, Principles, Contact, Colophon, Archive, Search, RSS, and detail routes beneath hidden sections.

The current public site is an intentionally minimal public portfolio, not an unfinished archive.

## Design Direction

> A restrained personal archive with editorial typography and Luthier material character. It should feel like one person's evolving corner of the web, not a product launch, agency portfolio, premium publication, or polished design-system showcase. Content should lead; design should provide atmosphere and structure without demanding attention.

- Restrained rather than maximal.
- Personal rather than corporate.
- Slightly rough through honesty and directness, not decorative grunge.
- Light and dark modes as material siblings.
- Warm paper-like light theme.
- Charcoal studio-like dark theme.
- Limited card usage.
- Limited grid usage.
- Modest typography scale.
- Compact navigation and footer.
- Real images added gradually.

Practical test:

> Could this page be mistaken for the launch page of an expensive design product?

If yes, reduce typography, remove a card or button, reduce spacing, simplify copy, and make it feel more like a document.

## Content Principles

- Use only accurate, public-safe information.
- Do not publish confidential Sarvam information.
- Do not fabricate metrics, dates, claims, publications, or outcomes.
- Hide incomplete sections rather than showing "Coming soon."
- Build one complete vertical slice at a time.
- Prefer a small amount of real content over a large placeholder architecture.
- Keep professional work as the spine.
- Let personal interests add depth without becoming a generic hobbies page.
- Avoid overly profound or performative language.
- Write in a direct, personal voice.
- Review every visible sentence manually before publishing.
- Do not enable a section because the architecture exists. Enable it when at least one complete piece of real content makes the section useful on its own.

## Phase 1 - Complete

Phase 1 shipped the minimal public portfolio:

- Minimal homepage.
- About page from `content/about.md`.
- Work page from `content/work.md`.
- Light, dark, and system themes.
- GitHub Pages deployment.
- Hidden unfinished routes under minimal launch mode.
- Metadata, navigation, sitemap, RSS, search, and production guards appropriate to the current public site.
- Compact header exposing Work and About.
- Compact footer.

`content/about.md` and `content/work.md` are frozen v1. Do not casually rewrite them while adding future sections.

## Phase 2 - Breadth / Personality

Recommended order:

1. Luthier project page.
2. Studio foundation.
3. First curated photographs.
4. First Substack essay.
5. Writing index connected to Substack.

### Luthier Project Page

Make Luthier the first public Project.

Questions to answer:

- Why does Luthier exist?
- Why the name?
- What problem was it trying to solve?
- What principles guide it?
- What does the implementation contain?
- How did building this portfolio change Luthier?
- What assumptions failed when theory met a real project?
- What comes next?

The page itself should demonstrate Luthier without becoming a Luthier advertisement.

### Studio Foundation

Start with Music and Reading.

Music can include a short introduction, current listening, selected favorite artists or albums, concerts, and guitar. Do not build a music database before there is meaningful content.

Reading can start with currently reading, recently read, and books or series worth returning to. Reading notes can become content later if they become a real practice.

### First Curated Photographs

Add photographs gradually. Start by selecting real images before designing a large gallery.

Possible first set:

- 2-3 concert photographs.
- 1-2 travel or street photographs.
- 1 object, room, or environmental photograph.
- Optional portrait.

### First Substack Essay

Publish one real essay before exposing Writing. Keep the first integration manual and stable.

### Writing Index Connected To Substack

Add a Writing page only after at least one real external or native entry exists. Use a native Luthier-styled list rather than Substack embed cards.

## Phase 3 - Depth

Potential later work:

- First detailed Work case study.
- Richer project pages.
- Concert archive.
- Photography collections.
- Selected reading notes.
- Deeper Studio material.

Any Work case study requires public-safety and confidentiality review before publishing.

## Long-Term / Only When Earned

Keep hidden until enough real content exists:

- Library.
- Collections.
- Timeline.
- Ideas.
- Uses.
- Principles.
- Unified Archive.
- Search.

Do not enable a section because the architecture exists. Enable it when at least one complete piece of real content makes the section useful on its own.

## Next-Content Backlog

| Item                           | Section          | Status | Priority | Required material                                   | Public-safety review | Image needed | Ready to publish |
| ------------------------------ | ---------------- | ------ | -------- | --------------------------------------------------- | -------------------- | ------------ | ---------------- |
| Luthier project page           | Projects         | idea   | high     | Purpose, status, repository link, design decisions  | no                   | optional     | no               |
| Music landing page             | Studio           | idea   | high     | Taste, current listening, organizing principle      | no                   | optional     | no               |
| Reading foundation             | Studio           | idea   | high     | Current/recent reading and durable favorites        | no                   | optional     | no               |
| First curated photographs      | Studio/Images    | idea   | high     | Selected real images, captions, alt text            | yes if identifiable  | yes          | no               |
| First Substack essay           | Writing/Substack | idea   | high     | Essay draft, publication name, canonical URL        | yes if work-related  | optional     | no               |
| Writing index                  | Writing          | hidden | high     | At least one real external or native entry          | no                   | no           | no               |
| Multilingual speech case study | Work             | idea   | medium   | Public-safe scope, role, lessons, shareable outcome | yes                  | optional     | no               |
| Expressive TTS case study      | Work             | idea   | medium   | Public-safe scope, evaluation notes, lessons        | yes                  | optional     | no               |
| Portfolio project page         | Projects         | idea   | medium   | Rebuild goals, implementation notes, screenshots    | no                   | yes          | no               |
| Coppermind project page        | Projects         | idea   | medium   | Purpose, status, current links, lessons             | no                   | optional     | no               |
| Sazed project page             | Projects         | idea   | medium   | Purpose, status, current links, lessons             | no                   | optional     | no               |
| One concert entry              | Studio           | idea   | medium   | Date, venue, memory, public photo if available      | no                   | yes          | no               |
| Guitar page                    | Studio           | idea   | low      | Journey, practice, gear if public-safe              | no                   | optional     | no               |
| Now page                       | About/Now        | hidden | low      | Current public update                               | yes                  | no           | no               |

## Substack Strategy

### Portfolio Owns

- Identity.
- Work.
- Projects.
- Studio.
- Curated writing index.
- Selected essays metadata.
- Personal archive.
- Stable links.
- Short native musings or notes when appropriate.

### Substack Owns

- Long-form essays.
- Technical essays.
- Personal reflections.
- Newsletter subscriptions.
- Email delivery.
- Publishing distribution.

### Initial Integration

Use the simplest approach first:

- Create a Substack publication.
- Keep full essays on Substack.
- Add a Writing page to the portfolio only after real posts exist.
- Each portfolio entry contains title, publication date, short excerpt or description, content type, external link, and optional featured state.
- Use a native Luthier-styled list rather than Substack embed cards.
- Add a visible Subscribe link.

### Later RSS Integration

When useful:

- Read the Substack RSS feed during the Astro build.
- Generate a latest-posts index.
- Continue supporting manually featured essays.
- Exclude client-side API dependencies.
- Do not require a database.
- Add a scheduled GitHub Action later only if automatic refresh becomes important.
- Otherwise rebuild manually after publishing.

### Ownership And Backups

- Keep local Markdown backups of every important Substack essay.
- Do not depend on Substack as the only permanent copy.
- Keep backups private or unpublished when appropriate.
- Store original images separately.
- Record publication date and canonical URL.

### Duplicate-Content Policy

Initial policy:

- Full essay is canonical on Substack.
- Portfolio contains metadata, excerpt, and link only.
- Do not publish the full text in both places.

If the portfolio later becomes canonical, revisit canonical URL handling and document the migration before changing behavior.

### Future Domain Structure

Preferred future setup:

- `hdidwania.com` - main portfolio.
- `writing.hdidwania.com` - Substack.

For now:

- Use the normal Substack domain.
- Do not purchase Substack custom-domain support until publishing is consistent.
- Keep hosting on GitHub Pages.

## Feature-Release Rule

Before enabling any hidden section, require:

1. At least one complete real item.
2. Natural public copy.
3. No scaffold markers.
4. Both themes reviewed.
5. Mobile reviewed.
6. Links verified.
7. Metadata reviewed.
8. Confidentiality reviewed where relevant.
9. Footer and navigation impact reviewed.
10. Production build checked.

Prefer keeping a section hidden over launching an empty index.

## Workflow For Every Future Addition

1. Collect facts and source material.
2. Draft content separately.
3. Confirm public-safety and factual accuracy.
4. Add the content entry.
5. Enable the route or feature only when complete.
6. Review light and dark modes.
7. Review mobile.
8. Run checks and production build.
9. Inspect the production preview.
10. Commit with a narrow message.
11. Push to `master`.
12. Verify GitHub Actions.
13. Verify production.
14. Update the roadmap status.

Suggested commit-message patterns:

- `Add Luthier project page`.
- `Publish first music entry`.
- `Publish first Substack essay`.
- `Add Substack writing index`.
- `Add first Work case study`.

Avoid bundling unrelated content and design changes.

## Domain And Cost Strategy

### Current

- GitHub Pages.
- `hdidwania.github.io`.
- No hosting cost.
- No analytics.
- No paid services.
- No custom domain.

### Later

Preferred domain:

- `hdidwania.com`.

Alternative:

- `hdidwania.in`.

Expected architecture:

- Registrar and DNS.
- GitHub Pages hosting.
- Free HTTPS.
- Only recurring mandatory cost is domain renewal.

Do not buy:

- Separate hosting.
- Paid CMS.
- Paid SSL.
- Paid search.
- Paid analytics.
- Registrar hosting bundles.

Possible future writing domain:

- `writing.hdidwania.com`.

Only connect it to Substack when publishing consistently.

## Open Decisions

- First Luthier page framing.
- First Studio slice.
- First Substack publication name and URL.
- First personal image.
- First Work case study.
- Whether Library should be top-level when enabled.
- Which notes remain native versus Substack.
- When to buy `hdidwania.com`.
- Whether to add privacy-friendly analytics later.
- Whether exact location should ever be public.
- Whether resume PDF should be public.
- Whether short native writing should have RSS.
