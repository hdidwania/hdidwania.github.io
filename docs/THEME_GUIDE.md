# Theme Guide

## Philosophy

The two themes are two Luthier expressions, not inversions.

Light: paper, wood, warm daylight, bronze, ink, editorial reading, workshop precision.

Dark: charcoal, blackened steel, brass, low stage light, night studio, listening room, illuminated workshop.

## Implementation

The site imports `@luthier/tokens/css` and `@luthier/themes/density.css`. Luthier already defines `[data-theme="light"]` and `[data-theme="dark"]` semantic roles.

`ThemeScript.astro` applies the resolved theme before paint. `ThemeControl.astro` persists `light`, `dark`, or `system` in local storage through a quiet native select.

## Component Behavior

Components should use `--lt-color-*`, spacing, radius, and motion tokens. Do not add component-specific hard-coded light/dark colors unless documenting a Luthier gap.

Cards are no longer the default surface. Prefer ruled rows, plain metadata, inline links, and narrow prose measures unless the content is genuinely object-like or media-led.

Grid texture is contextual:

- `grid="none"` for prose, articles, and quiet personal pages.
- `grid="subtle"` for home and index pages that benefit from light structure.
- `grid="technical"` for development review, diagrams, and workshop-like surfaces.

## Contrast and Motion

Use near-black and charcoal in dark mode, not pure black. Respect `prefers-reduced-motion`; transitions should be subtle and token-based.

## Media and Code

Figures, galleries, placeholders, code blocks, tags, metadata, forms, and focus states must be checked in both themes. Placeholder media should remain intentional in dark mode.

## Luthier Gaps

Potential upstream additions: framework-neutral theme persistence helper, static-site theme recipe, editorial archive primitives, and theme-aware placeholder media guidance.
