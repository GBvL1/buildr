# Dials

Two dials. Flags: `--hands-off --checkins --copilot` (involvement), `--quick --standard --max` (effort). Defaults: **check-ins + standard**.

Precedence: flag in this request > `## Buildr settings` in DESIGN.md > defaults. `--rounds N` overrides the effort's round count.

Users can say these in plain words (`references/guide.md`); flags are optional.

## Involvement (what pauses)

| Level | Behavior |
|---|---|
| hands-off | Asks nothing. Uses defaults and brief guesses, states the choices, picks directions itself. |
| check-ins | Pauses for: the brief (first run), the direction pick, and once before finishing (screenshots + remaining issues). |
| co-pilot | Check-ins, plus approves the skill plan before any work, and each screen in flow mode. |

## Effort (how deep)

| Level | Review rounds | Directions | Checks | Optional steps |
|---|---|---|---|---|
| quick | 0-1 (1 if it can run) | none | built-in only | skip (mockup; motion unless asked) |
| standard | 2 | 2 with check-ins/co-pilot; none when hands-off | built-in | as the mode says |
| max | 3 | 3 (hands-off: buildr still renders and picks) | built-in + axe/Lighthouse (see review-loop) | all |

Audit mode ignores rounds and directions; effort only sets the depth of the report.

## Saved settings

Block in DESIGN.md:

```
## Buildr settings
involvement: check-ins
effort: standard
```

- First run (no block): add one line to the brief message naming this run's dials: "Dials: <involvement>, <effort> — reply to change." Write those into the block.
- Hands-off writes the block silently.
- Later, change the block only when the user passes a flag with "save" or "from now on". Otherwise a flag applies to this run only.
