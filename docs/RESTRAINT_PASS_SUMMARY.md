# Restraint Pass Summary

## What Changed

- Reduced the site from a launch-page posture to a quieter personal archive posture.
- Narrowed layout measures: prose is around 700px, standard pages around 1040px, and wide layouts around 1180px.
- Removed the persistent body grid. Pages now opt into `grid="none"`, `grid="subtle"`, or `grid="technical"`.
- Reduced display typography on homepage, landing pages, section headers, and article pages.
- Simplified the header by removing the tagline, reducing nav treatment, and keeping primary navigation to Home, Work, Projects, Writing, Studio, and About.
- Replaced the segmented theme control with a quiet native select while keeping light, dark, system, persistence, and no-flash behavior.
- Reworked the footer into a compact contact/archive strip instead of a sitemap.
- Made tags and status labels plain metadata instead of decorative pills.
- Shifted homepage, Writing, Work, Studio, and Library surfaces toward ruled rows and compact lists.
- Made article pages grid-free, narrower, and faster into the body.
- Updated `/dev/design-review/` with compact typography, intro variants, grid intensity samples, row/card comparisons, and mobile-friendly wrapping.

## Content Changes

- Replaced public Work scaffold language with authored public outlines.
- Kept confidential Sarvam/system details omitted without exposing editorial TODOs.
- Reworded high-level project pages so they read as sparse public notes rather than placeholders.
- Replaced "Date to confirm" fallbacks with neutral public wording.
- Expanded the production guard to reject public scaffold language in generated output.

## Documentation Changes

- Added `docs/RESTRAINT_PASS_PLAN.md` before implementation.
- Added this summary after implementation.
- Updated `docs/CURRENT_STATE.md`, `docs/THEME_GUIDE.md`, `docs/CONTENT_GUIDE.md`, and `docs/LAUNCH_CHECKLIST.md`.
- Expanded `docs/luthier-future-notes.md` with structured Luthier improvement notes using Observation, Current guidance, Why insufficient, Proposed clarification, and Applicability.

## Remaining Editorial Decisions

- Decide whether Library, Collections, Ideas, Timeline, and deeper Studio routes should remain discoverable only through archive/search/footer until they have stronger public content.
- Add real media and captions for Studio and project pages.
- Add browser-level tests for theme persistence and mobile wrapping.
