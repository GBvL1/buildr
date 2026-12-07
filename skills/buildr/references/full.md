# Full runs

Read this before a full run (anything that is not the light path, a follow-up, or an audit). The always-rules in SKILL.md still apply.

While building: `function.md`; with a reference, `reference.md` (after the feel-card stop). Dials: `--hands-off | --checkins | --copilot`, `--quick | --standard | --max`, default check-ins + standard or DESIGN.md's `## Buildr settings` (`dials.md`). `--rounds N` overrides the review rounds; `0` skips them.

## 0. Understand (always, before anything else)

1. **Project rules**: `CLAUDE.md`, `DESIGN.md` (settings, preferences, tokens, decision log), `PRODUCT.md`, `SPEC.md`, `.impeccable/`. **Project rules beat buildr.** If DESIGN.md sets a style, do not pick a new one.
2. **Platform & stack**: detect with `references/platforms.md`.
3. **Existing components**: what can be reused.
4. **Interpret** the request into one internal line: `mode · platform · surface (page/screen/flow/component/system) · audience · ambition (fix / improve / showcase) · reference (url / image / name / none, and how close) · constraints`. Read what is meant, not only what is said: "make it pop" on a dashboard is polish with hierarchy, not neon; "clean up the settings page" is redesign-light, keep behavior.
5. **Brief**: no DESIGN.md and the mode is build, redesign or flow → `references/brief.md`. Redesign: look at the current UI before asking. Hands-off: no questions, state the assumptions. Otherwise at most 3 questions plus the dials line, all in one message, then write DESIGN.md.

## 1. Skill plan

Build the plan from `references/catalog.md`: for each step the mode needs, take the best **installed** skill for that role (check the session's skill list and tools, no disk scan). Platform-specific beats general; an installed design skill not in the catalog is used when it fits the role better ("found installed"). A missing recommended skill → one `Tip:` line with its install command, then the fallback. Never install anything.

The plan you send first (SKILL.md) follows `references/guide.md`; with flags or a mode name, use this technical block. Then go (co-pilot: wait for OK):

```
Buildr: redesign · Next.js web · check-ins · standard (2 rounds, 2 directions)
Plan: impeccable critique → ui-ux-pro-max → directions (design-taste-frontend vs minimalist-ui) → 21st + shadcn → impeccable build → emil-design-eng → gate
Tip: Chrome DevTools MCP would add Lighthouse checks — /plugin marketplace add ChromeDevTools/chrome-devtools-mcp
```

### When a routed skill disagrees with buildr

Routed skills give design guidance; **buildr runs the show**. Project rules > this request > buildr's dials and rules > the routed skill.
- Its questions, wait gates or "init" steps: ask only at buildr's pauses; otherwise answer from the brief.
- Its launcher, downloads, installs or binaries: skip them and follow its written guidance. (Reading component code with `mcp__21st__get_component` is fine; adding a package is not.)
- Its stack, image or extra-style demands that don't fit this project: ignore that part.
- Report-style skills (reviews, accessibility): fix the findings, don't write their long report (audit mode excepted).
- Always pass the task as the skill's args; some skills only greet without one.
Load a skill only if it will change the result: a one-screen job does not need twelve, whatever the effort.

## 3. Direction

DESIGN.md already has a style → follow DESIGN.md and skip this: load **no** taste skill, not even the one matching that style.
A reference to resemble → `references/reference.md`: its feel card is the direction; no taste pick (max effort: directions are 2–3 readings of the card).
Otherwise start from `references/look.md` (directions: one starting point each), then the dials decide (`references/dials.md`):
- **Directions** (`references/directions.md`): render 2–3 real HTML boards with this product's content, show them side by side; the user picks or mixes (hands-off: buildr picks and says why).
- **No directions** (quick, or hands-off at standard): pick exactly one taste skill:

| Direction | Skill |
|---|---|
| default / unsure, landing pages, portfolios | design-taste-frontend |
| premium, agency, "expensive" | high-end-visual-design |
| calm, editorial, content-first | minimalist-ui |
| data-heavy, technical, raw | industrial-brutalist-ui |
| bold scroll storytelling, GSAP (web only) | gpt-taste |

Direction boards may each draw on a different taste skill; the build uses one, never two. On native, a taste skill is read for direction only, never pasted as code. Record the choice in DESIGN.md.

## 4. Components (stop at the first that fits)

Web: the project's own → 21st.dev via `mcp__21st__search` then `mcp__21st__get_component` (1–3 focused queries, look at thumbnails, adapt to the tokens, note the ids) → vercel:shadcn when the project uses shadcn or React + Tailwind → write it (agent-skills:frontend-ui-engineering). Stack helpers: vercel:react-best-practices, vercel:nextjs.
Plain HTML or a non-React stack: skip 21st and shadcn code sources.
Native: the project's own → platform built-ins → a library already in the dependencies → write it.
An MCP not connected → one line, continue.

## 5. Motion

Only where it helps: design-motion-principles for what to animate, emil-design-eng for how it should feel, then write it with the motion-build skill that fits (`catalog.md`): animate for one element, choreograph when several move together, gestures for drag/swipe/sheets, animate-expo on Expo. Redesign with existing motion: design-motion-principles critique first, remove-animations for what has no purpose. Anything animated → animation-performance before the gate. Respect reduced motion on every platform. Quick effort: skip unless asked.

## 6. Gate before saying done (all modes except audit)

Quick effort: steps 1, 4 (one round), 5 (if the involvement dial pauses there) and 7 only, plus a glance at the empty and error states.

1. **ponytail:ponytail-review** on the change.
2. **Accessibility** skill on what changed.
3. **Works and states**: run the checks and use test (`references/function.md` §6), then `references/states.md` for each changed screen. Max effort or "stress test": break-ui on lists and cards; fix-layout-shift on pages that load data, fonts or images.
4. **Review loop**: `references/review-loop.md` — screenshots, `scripts/checks.js` measurements, critique, fix; rounds from the effort dial.
5. **Check-in** (check-ins, co-pilot): final screenshots + issues left, wait for OK.
6. **DESIGN.md**, if there is one (component and polish don't create it): tokens if changed; one decision-log line per real decision.
7. **Reply** as `references/guide.md` says; with flags or mode names include: mode, platform, dials, skills run (mark "found installed"), tips given, 21st ids, `Review: N rounds, checks: X found / Y fixed, M left`, what you did not check.

## Fallbacks

- Invoke skills by exact name with the Skill tool; read each only when its step comes.
- A skill missing (say so in one line): ux-rules or taste → impeccable alone; impeccable → agent-skills:frontend-ui-engineering; motion → keep it minimal; critique/review → the review-loop rubric; nothing fits → do it yourself with the rubric as the bar.
- Never two taste skills. Never pick a new style over DESIGN.md.
- Long whole-page output: full-output-enforcement if installed.
