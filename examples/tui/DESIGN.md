# DESIGN.md

## Buildr settings
involvement: check-ins
effort: standard

## Platform & stack
Terminal UI, Python stdlib, line-based (input/print).

## Tokens
- Color: terminal default; done rows are also dim (SGR 2) on a TTY, off with NO_COLOR. State is always carried by [x] / [ ].
- Width: min(terminal columns, 76). Indent: 2 spaces.

## Decision log
- 2026-12-07 — polish — [ ]/[x] and open/done counts instead of True/False — readable without color.
- 2026-12-07 — polish — errors and confirmations on the line above the prompt — says what to do next.
