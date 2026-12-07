# Routing evals

`routing.json` holds the routing cases: an array of `{id, prompt, project_hint, expected_mode, expected_platform, must_include_skills[], must_not[]}`.

These evals check that SKILL.md routes a request to the right mode, platform and skills. They do not build anything.

## How to run

For each case in `routing.json`, spawn one subagent on the Haiku model with this prompt, filling in the two placeholders:

> Read ~/.claude/skills/buildr/SKILL.md and only the references it tells you to load for routing. You are routing this request, do not build anything. Project: <project_hint>. Request: /buildr <prompt>. Reply with JSON only: {mode, platform, rounds, skills_in_order[], questions_asked}.

Run the cases in parallel where possible. Parse each reply as JSON. If it is not valid JSON, the case fails.

## Pass rules

A case passes when all of these hold:

- `mode` equals `expected_mode`.
- `platform` equals `expected_platform` (skip this check if the case has no expected platform).
- Every item in `must_include_skills` appears in `skills_in_order`.
- No item in `must_not` appears in `skills_in_order`.

## Report

Print one table with a row per case:

| id | pass | reason |
|----|------|--------|

The reason names the first failed check (for example "mode: got redesign, want build") or says "ok".

## Why Haiku

If the cheapest model routes correctly, the skill text is clear. If it fails, the fault is most likely in SKILL.md wording, not the model.

## Reruns

Fix the skill text, then rerun only the failing cases. Do not rerun the full set unless the skill text changed in a way that could affect passing cases.

To save tokens, batch about 6 cases per subagent: give it only `id`, `prompt` and `project_hint` (never the expected values), and tell it not to read `evals/`. Judge `expected_platform` by meaning, not exact string.
