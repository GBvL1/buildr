# Brief & DESIGN.md

## Part A: Intake

Ask at most 3 questions, in ONE message. Skip any the request or repo already answers (README, PRODUCT.md, existing UI).

1. **Who and job**: who uses it, and the one job they come to do?
2. **Feeling and references**: how should it feel? Name 1-3 products/sites you like.
3. **Hard constraints**: brand colors/fonts, platform, accessibility level, deadline/scope?

First-run brief message also carries one line: "Dials: <involvement>, <effort> — reply to change." (see `references/dials.md`). It does not count toward the 3 questions. Hands-off skips the questions entirely and uses defaults.

Greenfield and no answers: pick sensible defaults, state them in 3-5 lines, go. Do not ask again.

## Part B: DESIGN.md (write in project root)

If DESIGN.md exists in another shape, append the sections below instead of restructuring it.

```markdown
# DESIGN.md

## Buildr settings
involvement: check-ins
effort: standard

## Brief
- Users:
- Job (one sentence):
- Feeling:
- References:
- Constraints:

## Platform & stack
<platform from references/platforms.md, framework, styling, component lib>

## Style direction
<2-3 lines>. Taste skill: <name> (web) | Guideline: <HIG / Material 3 / Fluent 2 / ...> (native)

## Tokens
### Color
| Role | Hex | Contrast note |
|---|---|---|
| bg | | |
| surface | | |
| text | | on bg: x:1 |
| muted | | |
| accent | | on bg: x:1 |
| danger / success | | |
### Type
Fonts: <heading> / <body> / <mono>. Scale: <e.g. 12 14 16 20 24 32 48>, line heights.
### Spacing
<e.g. 4 8 12 16 24 32 48 64>
### Radius
<sm / md / lg / full>
### Elevation
<levels: shadow or border recipe>
### Motion
Durations: <e.g. 120 / 200 / 320ms>. Easings: <e.g. out: cubic-bezier(.2,.8,.2,1)>. Reduced motion: <rule>.

## Components
- Existing / reused: 
- Sourced (e.g. 21st ids, shadcn names, library): 
- Written new: 

## Decision log
- YYYY-MM-DD — mode — decision — why
```

### Rules
- Update Tokens whenever they change; never leave them stale.
- Append to the Decision log after every buildr run that changes UI.
- Keep under ~150 lines. Prune old log entries into one-line summaries.
- Style is set once. Later runs follow it; never pick a new taste skill.
