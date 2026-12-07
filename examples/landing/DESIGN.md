# DESIGN.md

## Buildr settings
involvement: hands-off
effort: standard

## Brief
(assumed, hands-off)
- Users: board members and treasurers of housing associations
- Job (one sentence): decide whether to request access for their association
- Feeling: trustworthy, plain, checkable
- References: none
- Constraints: static HTML/CSS, no packages, WCAG AA

## Platform & stack
Web, plain HTML/CSS, one inline script for form validation.

## Style direction
Ledger-like clarity: pine on mint-grey, a working cost split as the hero visual. Auto light/dark. Taste skill: design-taste-frontend

## Tokens
### Color
| Role | Light | Dark |
|---|---|---|
| bg | #eef3f0 | #0e1714 |
| surface | #ffffff | #16231e |
| text | #10231c | #e8f0ec |
| muted | #47594f | #a7b9b0 |
| accent / on | #0b5d43 / #ffffff | #6fd3a8 / #06251a |
| line / field border | #c9d6cf / #6d8076 | #2b3d35 / #728a7f |
| danger | #a3231b | #ff9d94 |
### Type
Avenir Next, system fallback. Body 17/1.6, h2 29-42, h1 38-60.
### Spacing
8 12 16 24 32 40 56 64 80 96
### Radius
controls 8, panel 14
### Elevation
1px border, no shadows
### Motion
140ms press, 200ms amount slide, cubic-bezier(.23,1,.32,1). Reduced motion: all off.

## Components
- Existing / reused: none
- Sourced: none (21st search returned React heroes, nothing fit)
- Written new: nav, cost-split table with key switcher, 3-step flow, definition list, FAQ (details), access form

## Decision log
- 2026-12-07 build: real HTML split table instead of images (no image tool, no downloads)
- 2026-12-07 build: system font (self-hosting would need a download)
- 2026-12-07 build: no pricing or social proof (no facts to base them on)
