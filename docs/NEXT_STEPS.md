# Portfolio — Next Steps

Status: Historical planning document - see `docs/CURRENT_STATE.md` for the current implementation and `docs/PORTFOLIO_ROADMAP.md` for canonical future work.

Phase 1 of the portfolio redesign is complete.

The current site is intentionally small.

Public:

- Home
- About
- Work

Everything else should remain hidden until it contains something worth publishing.

The goal from here is not to "finish the portfolio."

The goal is to let the site accumulate a body of work gradually.

---

## Design north star

The site should feel like a personal archive rather than a portfolio product.

It should be:

- restrained
- personal
- readable
- slightly rough
- editorial
- content-first
- maintained by one person
- comfortable evolving over years

It should not feel like:

- a product launch
- a design-agency portfolio
- a résumé template
- a dashboard
- a premium magazine
- a demonstration of every Luthier component

A useful test:

> Could this page be mistaken for the launch page of an expensive design product?

If yes:

- reduce typography
- remove a card
- remove a button
- reduce spacing
- simplify the copy
- make it feel more like a document

---

# Phase 1 — Complete

## Home

Purpose:

A minimal introduction.

Keep it small.

Do not turn it into a content dashboard as new sections appear.

Over time, it may gain a few quiet links to selected material.

---

## About

Purpose:

Explain the person.

Owns:

- personal journey
- how I arrived at my current work
- how I like to work
- life outside work

`content/about.md` is frozen v1.

Do not casually rewrite it while working on other sections.

Possible future change:

After the site has existed for some time, reconsider whether the Journey section should be shortened.

Not urgent.

---

## Work

Purpose:

Explain the work.

Owns:

- current scope
- areas I work on
- selected systems
- compact career history

`content/work.md` is frozen v1.

Work should remain more technical and scannable than About.

Future updates may include:

- new public model releases
- better links
- selected case studies
- public talks / publications when meaningful

Avoid turning the page into a complete CV.

---

# Phase 2 — Add breadth

The next phase should add dimensions of me that are not already represented by About and Work.

Recommended order:

## 1. Luthier

Make Luthier the first public Project.

Questions to answer:

- Why does Luthier exist?
- Why the name?
- What problem was I trying to solve?
- What principles guide it?
- What does the implementation contain?
- How did building this portfolio change Luthier?
- What assumptions failed when theory met a real project?
- What comes next?

Useful material:

- light theme screenshot
- dark theme screenshot
- typography / token examples
- link to repository if public
- selected design decisions

Important:

The page itself should demonstrate Luthier without becoming a Luthier advertisement.

---

## 2. Studio

Studio should slowly become the personal side of the archive.

Do not expose all Studio subsections together.

Start with real content.

### Music

First version can contain:

- short introduction
- what I am listening to
- selected favourite artists/albums
- concerts
- guitar

Do not build a Spotify clone.

Do not build a music database before there is meaningful content.

### Reading

Start very small:

- currently reading
- recently read
- books / series I return to

Do not build Goodreads.

Reading notes can become their own content later if I actually start writing them.

---

## 3. Photographs

Add photographs gradually.

Do not design a large gallery first.

Start by selecting real images.

Initial target:

- 2–3 concert photographs
- 1–2 travel or street photographs
- 1 object / room / environmental photograph
- optionally one portrait

Possible placements:

### Homepage

Eventually:

- one quiet environmental portrait

Not required.

### About

At most one image.

Could be:

- natural portrait
- desk / room
- guitar / books / environment

Avoid corporate headshot energy.

### Studio / Music

Concert photographs belong naturally here.

### Luthier

Screenshots and detail imagery.

### Work

Use:

- product screenshots
- public diagrams
- public launch/event images

Avoid generic AI imagery.

---

# Phase 3 — Writing

Use Substack as the publishing/distribution layer for substantial essays.

Portfolio remains the personal home and index.

## Substack owns

- long-form essays
- technical essays
- personal reflections
- subscribers
- newsletter delivery

## Portfolio owns

- curated Writing page
- selected essays
- title
- date
- description/excerpt
- link to Substack
- native short notes when appropriate

Initial model:

Full article lives on Substack.

Portfolio links to it.

Do not duplicate full articles on both platforms initially.

Potential future integration:

- ingest Substack RSS during Astro build
- show recent posts
- manually mark selected posts as featured
- add Subscribe link

Do not integrate Substack before actual essays exist.

---

# Candidate first essays

Potential ideas:

- Speech is not merely another user interface
- What should speech technology ultimately serve?
- The difference between a demo and a system
- Research to production engineering
- AI, craft, and why mastery still matters
- Building agents without outsourcing agency

Do not publish merely to populate Writing.

---

# Phase 4 — Add professional depth

Once the site has some breadth, return to Work.

Potential first case studies:

## Multilingual speech systems

Could cover:

- why multilingual speech is difficult
- Indian language context
- data
- evaluation
- production constraints
- lessons across model generations

## Expressive and contextual TTS

Could cover:

- expressivity
- controllability
- context
- evaluation challenges
- product implications

## On-device speech

Could cover public-safe parts of:

- latency
- efficiency
- constrained inference
- deployment

## Research → Production

Could be more systems/leadership oriented.

Every case study should undergo a public/confidentiality review before publishing.

---

# Long-term archive

These sections already exist architecturally but should remain hidden until they earn a reason to exist.

## Library

Eventually:

- books
- papers
- talks
- articles
- learning paths

Enable only when I am actually maintaining the material.

## Collections

For curated groups such as:

- albums
- concerts
- papers
- photographs
- books

Let collections emerge from accumulated material.

Do not populate artificial lists merely to launch the page.

## Timeline

Potentially useful once several years of site material exist.

Could combine:

- work
- projects
- writing
- concerts
- travel
- site milestones

Not needed now.

## Ideas

Only expose if there is a meaningful reason to publicly share unfinished ideas.

Be careful of performative "idea guy" energy.

## Uses

Low priority.

Could eventually include:

- software
- audio gear
- guitar
- photography
- workstation

Only if it becomes interesting.

## Principles

Very low priority.

Principles should first emerge naturally through work and writing.

Avoid writing a manifesto merely because the route exists.

---

# Rules for enabling a new section

Before exposing a hidden section:

- [ ] At least one complete real item exists
- [ ] The landing page is useful by itself
- [ ] No placeholder text
- [ ] No "Coming soon"
- [ ] Copy has been manually reviewed
- [ ] Public/confidentiality review completed where relevant
- [ ] Mobile reviewed
- [ ] Light theme reviewed
- [ ] Dark theme reviewed
- [ ] Metadata reviewed
- [ ] Links work
- [ ] Sitemap updated correctly
- [ ] Hidden sections still remain hidden
- [ ] Production build succeeds

If a section depends on future content to justify its existence, keep it hidden.

---

# Workflow for every new piece

1. Decide what the piece is trying to say.
2. Draft content outside the website.
3. Review the narrative.
4. Polish writing.
5. Perform a manual voice check.
6. Perform factual/public-safety review.
7. Freeze the content.
8. Ask Codex to integrate frozen content.
9. Review local production build.
10. Check mobile.
11. Check light and dark.
12. Commit narrowly.
13. Push to `master`.
14. Verify GitHub Actions.
15. Verify production.
16. Update `PORTFOLIO_ROADMAP.md`.

Do not mix:

- content writing
- major design changes
- architecture expansion

in the same iteration unless necessary.

---

# Images

General rule:

Use real images.

Avoid:

- stock photography
- generated decoration
- generic AI visuals

Images should either:

- document something
- establish atmosphere
- demonstrate a project
- preserve a memory

Do not add an image merely because a layout has space for one.

---

# Maintenance

## About

Durable.

Review occasionally, not continuously.

## Work

Living page.

Review when:

- role changes
- meaningful model/system ships
- public links become available
- descriptions become stale

## Home

Keep stable.

Only add new entry points when the underlying section is worth visiting.

## Studio

Update casually.

It is allowed to be uneven and personal.

## Writing

Update when something is actually published.

---

# Domain

Current:

`https://hdidwania.github.io/`

Future preferred:

`hdidwania.com`

Potential later structure:

- `hdidwania.com` — portfolio
- `writing.hdidwania.com` — Substack

Keep GitHub Pages hosting.

Do not add paid hosting unless there is a concrete need.

Likely long-term mandatory cost:

domain renewal only.

---

# When I return to this project

1. Read this file.
2. Read `CURRENT_STATE.md`.
3. Read `PORTFOLIO_ROADMAP.md`.
4. Pick one complete vertical slice.
5. Do not expand the architecture.
6. Draft content first.
7. Publish only when the piece is complete.
8. Update the roadmap afterward.

Recommended next task:

**Draft the Luthier project page.**

After that:

**Start a very small Studio page around Music and Reading.**

Phase 1 is frozen.

Let it breathe.
