# Taking control

Anything here can be said in plain words, at the start or mid-run.

## Change the plan

| They say | Do |
|---|---|
| "skip motion", "no review" | drop that step and say what is no longer checked |
| "use minimalist-ui", "use <skill> instead" | swap it in for that role; not installed → say so and keep the old one |
| "also run <skill>" | add it at the step it fits |
| "only the checks" | run just that step (below) |

The user's choice beats the catalog and buildr's defaults. It does not beat safety rules: nothing gets installed or added without asking.

## Run one step

| Ask | Runs | Edits files |
|---|---|---|
| "just check it" | `scripts/checks.js` + accessibility skill on what is there | no |
| "just critique it" | critique skill + review-loop rubric on screenshots | no |
| "just show me styles" | `references/directions.md` | only the temporary boards |
| "just polish the motion" | the motion skills, then one review round | yes |

No brief and no gate beyond what the row lists.

## Change and undo

After a build, plain follow-ups edit it in place (SKILL.md "Changing something already built"). `snapshot.sh list` shows what can be undone; snapshots live in `.buildr/history/` and never touch git.

## Plan only (`--plan`, "what would you do?", "don't change anything yet")

Reply with the plan line, the files likely to change, where you would stop, a rough size (quick / normal / thorough run), and any `Tip:`. Edit nothing, write no DESIGN.md, ask nothing.

## Saved preferences

"always use X", "never use Y", "from now on skip Z" → write to DESIGN.md (create it with only this block if there is none, and say so):

```
## Buildr preferences
prefer: minimalist-ui
never: gpt-taste, 21st
skip: motion
```

Read it at the start of every run. This request beats it; it beats the catalog. "forget my preferences" removes the block.
