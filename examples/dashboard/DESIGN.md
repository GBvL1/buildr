# DESIGN.md

## Buildr settings
involvement: check-ins
effort: standard

## Brief
- Users: owner or ops lead (assumed)
- Job (one sentence): check last month and spot orders that need action.
- Feeling: calm, fast to scan
- References: none given
- Constraints: static HTML/CSS/JS, no packages; no currency or brand given

## Platform & stack
Plain HTML/CSS/JS, one file.

## Style direction
"console": cool neutrals, one blue accent for actions, red only for problems, one KPI strip, dense table. No taste skill in the build (impeccable Operate guidance, ui-ux-pro-max palette).

## Tokens
### Color
| Role | Hex | Contrast note |
|---|---|---|
| bg | #f4f6f9 | |
| surface | #ffffff | |
| text | #0f172a | AA (checks.js) |
| muted | #475569 | AA |
| line / control border | #dbe1ea / #64748b | control border over 3:1 on white |
| accent (hover) | #0369a1 (#075985) | white text AA |
| danger | #b91c1c | AA, always with words |
### Type
system-ui. Scale: 14 16 20 28 32 48. Tabular figures.
### Spacing
4 8 12 16 24 32 48
### Radius
8 controls / 12 panels
### Elevation
1px line border, no shadows
### Motion
Button press only: 160ms cubic-bezier(.23,1,.32,1). Off under reduced motion.

## Components
- Existing / reused: native table, form, dl
- Sourced: none (21st searched, nothing fetched)
- Written new: KPI strip, search filter, empty state

## Decision log
- 2026-12-07 - redesign - picked "console" - fastest to scan
- 2026-12-07 - redesign - red/green "x" became "Needs attention"/"OK" - ASSUMED meaning, confirm
- 2026-12-07 - redesign - "Submit" became "Search" that filters orders - the old button did nothing
- 2026-12-07 - redesign - revenue largest, no charts or trends - no time series in the data
