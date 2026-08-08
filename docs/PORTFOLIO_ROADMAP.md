# Portfolio Roadmap

This is the canonical next-steps document for the portfolio. Use it when returning to the project after the minimal launch.

## When I return to this project

1. Read `docs/PORTFOLIO_ROADMAP.md`.
2. Check the next unfinished high-priority item.
3. Do not expand architecture.
4. Build one complete content slice.
5. Keep unfinished routes hidden.
6. Update this document after publishing.

## 1. Current Public State

- Production URL: `https://hdidwania.github.io/`.
- Deployment branch: `master`.
- Hosting provider: GitHub Pages through GitHub Actions.
- Current public routes: `/`, `/work/`, and `/about/` are the intended public launch surface. Utility output includes sitemap and RSS files, but they do not promote hidden content beyond those pages.
- Current launch mode: `siteFeatures.minimalLaunch` is `true`.
- Current visible homepage subtitle: `Speech · Systems · AI`.
- Current visible introduction: `I’m Himansu Didwania, a Founding Engineer at Sarvam AI. I work on speech synthesis, multilingual AI, and the path from research systems to production.`
- Current visible outside-work copy: `Outside work, I spend time with heavy music, fantasy, photography, and guitar.`
- Visible social links: Email, GitHub, LinkedIn, Twitter.
- Theme support: light, dark, and system modes with persisted preference.
- Hidden route behavior: in production minimal launch output, routes outside `/`, `/work/`, and `/about/` redirect to `/` with canonical `/`, `noindex,nofollow`, static meta refresh, and a visible fallback homepage link.
- Deliberately not public: Projects, Writing, Studio, Life, Library, Collections, Ideas, Timeline, Now, Uses, Principles, Archive, Search, and all detail routes beneath them.

The current public site is an intentionally minimal personal homepage, not an unfinished portfolio.

## 2. Design Direction

> A restrained personal archive with editorial typography and Luthier material character. It should feel like one person’s evolving corner of the web—not a product launch, agency portfolio, premium publication, or polished design-system showcase. Content should lead; design should provide atmosphere and structure without demanding attention.

- Restrained rather than maximal.
- Personal rather than corporate.
- Slightly rough through honesty and directness, not decorative grunge.
- Light and dark modes.
- Warm paper-like light theme.
- Charcoal studio-like dark theme.
- Limited card usage.
- Limited grid usage.
- Modest typography scale.
- Compact navigation and footer.
- Real images added gradually.

Practical test:

> Could this page be mistaken for the launch page of an expensive design product?

If yes:

- Reduce typography.
- Remove a card.
- Remove a button.
- Reduce spacing.
- Simplify copy.
- Make it feel more like a document.

## 3. Content Principles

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

## 4. Recommended Build Order

### Phase 0 - Complete

- Minimal homepage.
- Contact links.
- Light, dark, and system themes.
- GitHub Pages deployment workflow.
- Hidden unfinished routes.
- Minimal footer.
- Metadata and social links.

### Phase 1 - About

Status: complete.

Goal:

- Add a concise About page.
- Explain professional path and broader identity.
- Keep it personal, not resume-like.

Required content:

- Current role.
- Sarvam chapter.
- AI4Bharat.
- Skit.ai.
- Dreamscale AI.
- Earlier research experience.
- Music, fantasy, photography, and guitar.
- What connects these interests.

Launch criteria:

- Fully written.
- Factually reviewed.
- No placeholder sections.
- Mobile and both themes reviewed.

### Phase 2 - Work Overview

Status: complete.

Goal:

- Explain the problems and themes I work on.

Initial scope:

- Speech synthesis.
- Multilingual AI.
- Expressive and conversational speech.
- Evaluation.
- Research-to-production systems.
- Compact career timeline.

Do not require a detailed case study in this phase.

### Phase 3 - First Case Study

Choose one:

- Multilingual speech systems.
- Expressive and conversational TTS.
- On-device speech.
- Research-to-production engineering.

Required structure:

- Context.
- Problem.
- Why it was difficult.
- My role.
- Public-safe approach.
- Outcome that can be shared.
- Lessons.
- Open questions.

Require a confidentiality review before publishing.

### Phase 4 - Projects

Start with:

1. Luthier.
2. Portfolio rebuild.
3. Coppermind.
4. Sazed.

Each project should only become public when it has:

- A clear purpose.
- Current status.
- Meaningful description.
- A screenshot or useful visual when appropriate.
- Repository or demo link when public.
- Lessons or decisions worth sharing.

### Phase 5 - Studio

Start with Music.

Possible first public items:

- Music landing page.
- Current listening.
- One concert entry.
- Guitar journey.
- One music reflection.

Then add:

- Photography.
- Books.
- Spaces.
- Other personal practices.

Do not expose empty Studio subsections.

### Phase 6 - Writing And Substack

Use the Substack strategy in section 6. Do not expose Writing until real posts or native notes are ready for public indexing.

### Phase 7 - Images

Add gradually:

- One portrait or environmental image.
- One concert image.
- One project screenshot.
- One room or meaningful-object image.
- One reading or book image.

Do not add stock imagery.

### Phase 8 - Long-Term Archive

Only enable when real content exists:

- Library.
- Collections.
- Timeline.
- Ideas.
- Uses.
- Principles.
- Archive.
- Search.
- Reading shelves.
- Papers.
- Learning paths.

## 5. Next-Content Backlog

| Item                           | Section          | Status | Priority | Required material                                     | Public-safety review | Image needed | Ready to publish |
| ------------------------------ | ---------------- | ------ | -------- | ----------------------------------------------------- | -------------------- | ------------ | ---------------- |
| About page                     | About            | done   | high     | Career facts, identity framing, personal throughline  | yes                  | optional     | yes              |
| Work overview                  | Work             | done   | high     | Work themes and compact career context                | yes                  | no           | yes              |
| Career timeline                | Work             | done   | high     | Dates and public role transitions                     | yes                  | no           | yes              |
| Multilingual speech case study | Work             | idea   | high     | Public-safe scope, role, lessons, shareable outcome   | yes                  | optional     | no               |
| Expressive TTS case study      | Work             | idea   | medium   | Public-safe scope, evaluation notes, lessons          | yes                  | optional     | no               |
| Luthier project page           | Projects         | idea   | high     | Purpose, status, repository link, design decisions    | no                   | optional     | no               |
| Portfolio project page         | Projects         | idea   | medium   | Rebuild goals, implementation notes, screenshots      | no                   | yes          | no               |
| Coppermind project page        | Projects         | idea   | medium   | Purpose, status, current links, lessons               | no                   | optional     | no               |
| Sazed project page             | Projects         | idea   | medium   | Purpose, status, current links, lessons               | no                   | optional     | no               |
| Music landing page             | Studio           | idea   | medium   | Taste, current listening, organizing principle        | no                   | optional     | no               |
| One concert entry              | Studio           | idea   | medium   | Date, venue, memory, public photo if available        | no                   | yes          | no               |
| Guitar page                    | Studio           | idea   | low      | Journey, practice, gear if public-safe                | no                   | optional     | no               |
| Photography page               | Studio           | idea   | low      | Small curated set and captions                        | no                   | yes          | no               |
| First Substack essay           | Writing/Substack | idea   | high     | Essay draft, publication name, canonical URL          | yes if work-related  | optional     | no               |
| Writing index                  | Writing          | hidden | medium   | At least one real external or native entry            | no                   | no           | no               |
| Now page                       | About/Now        | hidden | low      | Current public update                                 | yes                  | no           | no               |
| First portrait                 | Images           | idea   | medium   | Selected portrait or environmental image and alt text | yes                  | yes          | no               |
| First project screenshot       | Images           | idea   | medium   | Public-safe screenshot                                | yes if work-related  | yes          | no               |

## 6. Substack Strategy

### Portfolio Owns

- Identity.
- Work.
- Projects.
- Studio.
- Curated writing index.
- Selected essays.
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

If the portfolio later becomes canonical:

- Revisit canonical URL handling.
- Decide whether Substack carries excerpts or syndicated copies.
- Document the migration before changing behavior.

### Future Domain Structure

Preferred future setup:

- `hdidwania.com` - main portfolio.
- `writing.hdidwania.com` - Substack.

For now:

- Use the normal Substack domain.
- Do not purchase Substack custom-domain support until publishing is consistent.
- Keep hosting on GitHub Pages.

### Writing Types

- Essay: long-form argument, usually Substack.
- Technical essay: deep technical piece, usually Substack.
- Musing: short personal or technical realization, may remain native.
- Lab note: technical experiment or research diary, may remain native.
- Reading note: response to a paper, book, or article, may remain native.
- Field note: short observation from work, travel, music, or practice, may remain native.

Do not force every small note into the newsletter.

## 7. Feature-Release Rule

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

## 8. Workflow For Every Future Addition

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

- `Add About page`.
- `Publish work overview`.
- `Add Luthier project page`.
- `Publish first music entry`.
- `Add Substack writing index`.

Avoid bundling unrelated content and design changes.

## 9. Domain And Cost Strategy

### Current

- GitHub Pages.
- `hdidwania.github.io`.
- No hosting cost.
- No analytics.
- No paid services.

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

## 10. Open Decisions

- Exact About-page framing.
- First Work case study.
- First personal image.
- Whether Library should be top-level when enabled.
- Which notes remain native versus Substack.
- Substack publication name and URL.
- When to buy `hdidwania.com`.
- Whether to add privacy-friendly analytics later.
- Whether exact location should ever be public.
- Whether resume PDF should be public.
- Whether short native writing should have RSS.
