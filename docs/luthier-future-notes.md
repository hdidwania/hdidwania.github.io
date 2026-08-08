# Luthier Future Notes

This portfolio is the first real consuming implementation of Luthier. Use this file to record pain points and possible upstream improvements without immediately changing Luthier itself.

## Implementation Notes

- Astro/static consumption needs a first-class note in Luthier docs. Current docs are clear for yalc and React consumers, but a vanilla Astro site benefits from a smaller recipe: tokens plus themes only, no React.
- Portfolio case-study pages want a reusable editorial header pattern with confidentiality notes, role, organization, timeline, and related work.
- Long-form writing wants a Luthier-compatible metadata row and optional table-of-contents pattern that is not tied to React.
- Placeholder image/contact-sheet patterns are useful for personal archives before real images are selected.
- Feature-flag and visibility semantics are app-level today, but Luthier may eventually document patterns for disabled sections, unlisted records, and draft states in personal archives.
- Framework-neutral theme persistence is currently app-local. Luthier exports dark/light tokens, but an Astro/static recipe for no-flash system/light/dark mode would help future consumers.
- Editorial archive primitives are emerging locally: compact index rows, collection previews, library resource rows, and timeline events.

## Reusable Learnings

### Display Typography

#### Observation

The portfolio initially used display type and hero rhythm that felt closer to a product launch than a personal archive.

#### Current Luthier Behaviour/Guidance

Luthier provides compact, deliberate typography tokens and encourages strong hierarchy.

#### Issue

Without explicit upper bounds by context, large display typography can make editorial and personal sites feel like product launch pages. Internal page titles in particular should not inherit homepage or marketing hero scale by default.

#### Proposed Clarification

Add explicit display tiers and context guidance. Use giant display type only for rare moments. For personal and editorial contexts, recommend modest internal page titles, restrained homepage names, and smaller section headings that keep attention on the content.

#### Applicable Contexts

Personal websites, portfolios, writing archives, research logs, editorial pages, and public archives.

### Density

#### Observation

The portfolio worked best with narrower measures, smaller gaps, and faster entry into content than a typical product or marketing page.

#### Current Luthier Behaviour/Guidance

Luthier spacing tokens are compact, but composition examples can still be interpreted as generous product-page spacing.

#### Issue

Different surfaces need different density intents. The portfolio needed something closer to document/editorial than product.

#### Proposed Clarification

Introduce semantic density modes such as product, editorial, document, and compact/index. Add layout width guidance for reading pages, standard archive pages, and wider overview pages.

#### Applicable Contexts

Essays, case notes, homepages, archive indexes, About pages, and long-lived personal software.

### Cards

#### Observation

Equal-card grids made Work, Writing, Projects, and Studio feel like a SaaS brochure when the content was chronological, editorial, or archival.

#### Current Luthier Behaviour/Guidance

Luthier warns against generic oversized cards and decorative surfaces.

#### Issue

Cards can still feel like the default content container unless the guidance names better defaults for editorial material.

#### Proposed Clarification

Clarify that cards are not default content containers. Prefer rows, rules, prose, metadata, plain links, and typographic hierarchy for editorial content. Use cards when containment has semantic purpose, such as comparable objects, media-led entries, tools, or repeated modules.

#### Applicable Contexts

Index pages, writing archives, work lists, timelines, source libraries, project shelves, and search results.

### Grids

#### Observation

A persistent background grid made prose and quiet pages feel over-designed, while a contextual grid remained useful on home, index, and design-review surfaces.

#### Current Luthier Behaviour/Guidance

Luthier treats texture as optional and asks it to stay low-intensity.

#### Issue

The drafting grid is visually distinctive, but consumers need vocabulary for where it belongs and when it should disappear.

#### Proposed Clarification

Define grid variants such as none, subtle, and technical/strong. Recommend no visible grid for long-form prose, subtle grid for some landing/index contexts, and technical grid for development review, diagrams, or workshop-like surfaces.

#### Applicable Contexts

Static sites, docs, design-review routes, labs, dashboards, technical notebooks, and editorial archives.

### Navigation

#### Observation

Full sitemap navigation over-exposed future sections before they had enough content. The public launch improved when navigation became text-first, compact, and limited to Work and About.

#### Current Luthier Behaviour/Guidance

Luthier information architecture guidance supports progressive disclosure.

#### Issue

Personal and editorial sites need concrete rules for what belongs in primary navigation versus contextual links.

#### Proposed Clarification

Document a launch-scope navigation rule: expose only destinations with real content or clear utility in the primary nav. Prefer text-first navigation, understated current-page states, compact headers, and restrained theme controls.

#### Applicable Contexts

Personal portfolios, small studios, independent projects, early-stage archives, and editorial sites.

### Footer

#### Observation

A multi-column footer made the site feel like a product sitemap and exposed architecture that was not ready.

#### Current Luthier Behaviour/Guidance

Luthier supports restrained page composition, but footer examples may still lean toward product-site navigation.

#### Issue

Personal sites often need a footer pattern that confirms craft and ownership without becoming a secondary sitemap.

#### Proposed Clarification

Add a minimal footer pattern distinct from product-site sitemap footers. It should support one sentence, a few contextual links, or a timestamp without implying that every future section is public.

#### Applicable Contexts

Personal sites, editorial archives, single-author project pages, and minimal launch surfaces.

### Roughness / Personality

#### Observation

The desired rough, personal feel came from authored metadata, quiet omissions, direct content, simple links, evolving entries, visible timestamps, and real imagery.

#### Current Luthier Behaviour/Guidance

Luthier references craft and texture, but the boundary between tactile material character and decorative roughness can be fuzzy.

#### Issue

Consumers may add fake distressed styling where content-led personality would be better.

#### Proposed Clarification

Distinguish intentional imperfection and hand-maintained character from fake distressed styling. Encourage real content, asymmetry, plain links, dated notes, sparse shelves, and real images. Discourage grunge effects, handwriting fonts, fake paper tears, and decorative noise.

#### Applicable Contexts

Personal sites, studio logs, field notes, writing indexes, project shelves, and craft-oriented software.

### Light And Dark Themes

#### Observation

The portfolio works because light and dark themes feel like material siblings rather than simple inversions.

#### Current Luthier Behaviour/Guidance

Luthier exports light and dark tokens and supports semantic theme roles.

#### Issue

Consumers still need examples that preserve related material character across themes instead of swapping colors mechanically.

#### Proposed Clarification

Document paired material directions. For this portfolio, light is paper, ink, and bronze; dark is charcoal, brass, and studio. Theme guidance should describe equivalent atmosphere, not only equivalent contrast.

#### Applicable Contexts

Personal sites, editorial pages, long-form reading surfaces, and static sites with strong author identity.

### Page Vs Canvas

#### Observation

The portfolio frequently benefits from a narrower page/document primitive rather than an application or marketing canvas.

#### Current Luthier Behaviour/Guidance

Luthier includes layout tokens and broad composition guidance.

#### Issue

Without named primitives, consumers can overuse wide canvases and product-like sections for reading-first content.

#### Proposed Clarification

Add guidance distinguishing application canvas, marketing canvas, reading page, and document page. Personal archives should default to page/document primitives unless a specific section needs a wider canvas.

#### Applicable Contexts

About pages, Work overviews, essays, documentation, archives, and case studies.

### Content-First Principle

#### Observation

The site improved whenever design receded and the real copy carried the identity.

#### Current Luthier Behaviour/Guidance

Luthier emphasizes craft, material, and restrained composition.

#### Issue

Strong design-language features can still become the dominant identity, especially in a first consumer implementation trying to prove the system.

#### Proposed Clarification

Strengthen this rule: Luthier should disappear enough that the content remains the dominant identity.

#### Applicable Contexts

Personal portfolios, editorial archives, content-heavy sites, public notebooks, and early Luthier consumers.

### Minimal Personal Launch Mode

#### Observation

The launch needed a small public surface while preserving the larger archive architecture in source. After Phase 1, the public surface is `/`, `/about/`, and `/work/`.

#### Current Luthier Behaviour/Guidance

Luthier supports restrained navigation and compact page composition, but does not describe a minimal personal launch state.

#### Issue

Consumers may expose too many empty shelves because the long-term information architecture exists before the public content is ready.

#### Proposed Clarification

Add a minimal personal launch recipe: expose only complete pages, keep future sections hidden from navigation/sitemap/RSS/search/archive, use compact external links, keep the footer minimal, and avoid cards or visible grids by default.

#### Applicable Contexts

Personal sites, portfolios under reconstruction, early public archives, and first consuming implementations of a design language.
