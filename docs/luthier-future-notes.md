# Luthier Future Notes

This portfolio is the first real consuming implementation of Luthier. Use this file to record pain points and possible upstream improvements without immediately changing Luthier itself.

## Notes From Portfolio Implementation

- Astro/static consumption needs a first-class note in Luthier docs. Current docs are clear for yalc and React consumers, but a vanilla Astro site benefits from a smaller recipe: tokens plus themes only, no React.
- Portfolio case-study pages want a reusable editorial header pattern with confidentiality notes, role, organization, timeline, and related work.
- Long-form writing wants a Luthier-compatible metadata row and optional table-of-contents pattern that is not tied to React.
- Placeholder image/contact-sheet patterns are useful for personal archives before real images are selected.
- Feature-flag and visibility semantics are app-level today, but Luthier may eventually document patterns for disabled sections, unlisted records, and draft states in personal archives.
- Framework-neutral theme persistence is currently app-local. Luthier exports dark/light tokens, but an Astro/static recipe for no-flash system/light/dark mode would help future consumers.
- Editorial archive primitives are emerging locally: compact index rows, collection previews, library resource rows, and timeline events.

## Restraint Pass Notes

### Display Typography Upper Bounds

- Observation: The portfolio initially used display type and hero rhythm that felt closer to a product launch than a personal archive.
- Current guidance: Luthier documents compact, deliberate typography and provides useful token ranges.
- Why insufficient: It does not explicitly state when display type should stop scaling for personal, editorial, or archive contexts.
- Proposed clarification: Add context bands for display scale: personal archive, editorial article, product landing, and tool/dashboard. For personal archive pages, recommend homepage names around 72-88px, page titles around 48-64px, article titles around 42-56px, and section titles around 30-42px.
- Applicability: Personal websites, portfolios, writing archives, research logs, and any site where the author is the product only in a secondary sense.

### Rows Before Cards

- Observation: Equal-card grids made Work, Writing, Projects, and Studio feel like a SaaS brochure even when the content was chronological or archival.
- Current guidance: Luthier warns against generic oversized cards and decorative surfaces.
- Why insufficient: It does not name ruled rows as the default primitive for dense personal archives.
- Proposed clarification: Add an archive/list pattern where rows, rules, metadata columns, and plain links are the first choice; cards are reserved for genuinely comparable objects, media, or repeated tools.
- Applicability: Index pages, writing archives, work lists, timelines, source libraries, project shelves, and search results.

### Grid Intensity

- Observation: A persistent background grid made prose and quiet pages feel over-designed.
- Current guidance: Luthier treats texture as optional and asks it to stay low-intensity.
- Why insufficient: Consumers still need a vocabulary for when to use no grid, a subtle contextual grid, or a technical workshop grid.
- Proposed clarification: Define grid intensity modes: none for prose and personal pages, subtle for landing/index context, technical for development/design-review or diagrammatic spaces. Include recommended opacity, spacing, and dark-mode behavior.
- Applicability: Static sites, docs, design review routes, labs, dashboards, and technical notebooks.

### Personal Archive Density

- Observation: The site needed narrower measures, smaller gaps, and faster entry into content than a typical marketing page.
- Current guidance: Luthier spacing tokens are compact, but page composition examples can still be interpreted generously.
- Why insufficient: There is no recipe for personal archive density across desktop and mobile.
- Proposed clarification: Add layout width guidance: reading 680-760px, standard 900-1080px, wide 1120-1200px, with vertical spacing that favors continuity over ceremony.
- Applicability: Essays, case notes, homepages, archive indexes, about pages, and long-lived personal software.

### Navigation and Footer Restraint

- Observation: Full sitemap navigation and a multi-column footer over-exposed future sections before they had enough content.
- Current guidance: Luthier information architecture guidance supports progressive disclosure.
- Why insufficient: It does not give concrete public-site rules for what belongs in primary nav versus contextual links.
- Proposed clarification: Document a launch-scope navigation rule: expose only destinations with real content or clear utility in the primary nav; keep future shelves available through contextual links, archive, search, or a compact footer.
- Applicability: Personal portfolios, small studios, independent projects, and early-stage archives.

### Roughness Through Content, Not Decoration

- Observation: The desired rough, personal feel came from authored metadata, quiet omissions, and real constraints rather than torn-paper effects, heavy texture, or exaggerated handcrafted visuals.
- Current guidance: Luthier references craft and texture, but the boundary between tactile and decorative can be fuzzy.
- Why insufficient: Without examples, consumers can add visual roughness where content roughness would be better.
- Proposed clarification: Recommend using dated notes, compact status labels, sparse shelves, honest in-progress copy, and plain material contrast before decorative texture.
- Applicability: Personal sites, studio logs, field notes, writing indexes, project shelves, and craft-oriented software.

### One-Page Personal Launch Mode

- Observation: The urgent launch needed a homepage-only public surface while preserving the larger archive architecture in source.
- Current guidance: Luthier supports restrained navigation and compact page composition, but does not describe a single-page personal launch state.
- Why insufficient: Consumers may expose too many empty shelves because the long-term information architecture exists before the public content is ready.
- Proposed clarification: Add a "minimal personal launch" recipe with no internal nav, no cards, no grids by default, compact external links, and a small footer. Recommend hiding search, RSS, sitemap entries, and archive links until content is ready.
- Applicability: Personal sites, portfolios under reconstruction, early public archives, and first consuming implementations of a design language.
