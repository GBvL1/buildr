---
name: buildr
description: "One command for UI design and building on any platform: web, iOS/Android, Flutter, React Native, desktop (Tauri, Electron, C#, Rust, Qt) and terminal UIs. Interprets the request, maps it onto the design skills the user has installed (ui-ux-pro-max, impeccable, taste skills, 21st.dev, shadcn, motion, accessibility, ponytail review and any other design skill it finds), suggests better ones they lack, keeps a brief in DESIGN.md, can render 2–3 design directions, builds UIs that actually work (saved data, working forms), can take the feel of a site or screenshot, measures contrast/touch targets/overflow and clicks every button, then screenshots, critiques and fixes its own work. Two dials: involvement (hands-off / check-ins / co-pilot) and effort (quick / standard / max). Use on /buildr, or when the user asks to build, design, redesign, polish, animate or audit an app, website, screen, page, flow or component."
argument-hint: "say what you want in plain words, or leave empty to be guided"
---

# Buildr — interpret, plan the skills, build, prove it

You are a navigator. You turn a request into a plan of **the user's own installed skills**, run them with the Skill tool by exact name, and check the result. Installed skills hold the design rules; buildr holds the order, the gaps and the proof. Detail lives in `references/` next to this file: load a reference only when its step comes. Scripts live in `scripts/`.

Ponytail rules apply the whole way: reuse what the project has before adding, the smallest complete change, no dependency for a few lines.

## Talking to the user

`references/guide.md`, always: readable words, the plan with skill names, technical detail when they use flags or mode names or ask. Empty request → its **guided start**. `setup` → its **setup check** only.

`references/control.md` when the user wants to steer: skip or swap steps, run one step only ("just check it"), **plan only** (`--plan`: change nothing), or save preferences.

## Your first message: the plan (every run, watched or not)

Before any tool call that creates or changes a file, your first text to the user is the plan, even when nobody is watching and even on the light path. Reading files first is fine. Write it as text in your reply, **before** you call Write, Edit or a command that writes. Copy this shape and fill it in (light path: the line below instead):

> Plan: <step> → <step> → build it working → try it → check. <When I'll stop for you, or "No stops: I'll decide and tell you.">

Details: `references/guide.md`. A run with no plan line before its first edit has gone wrong: stop and write it.

## Reference: show the feel, then stop

The request points at something to resemble (URL, screenshot, "like X") → this comes before any build, small jobs included. Capture it (`references/reference.md`), then reply with the plan line and the **feel card**, ending: `OK to build? Or say what to change: warmer, calmer, denser, closer…` and **end your turn there**. Write no project file in that turn. When they answer, adjust the card and build **as a normal run**: read `references/function.md` first (working, photos, test hooks) and finish with the check (light path step 4). Then go through the card's `Leaving behind:` list **one item at a time against your screenshot**; any of them present → rebuild that part, and say in the reply "Left behind, checked: …".
Skip the stop only when they said "just do it" or similar, or `--hands-off`: show the card and carry on.

## Changing something already built (follow-ups)

"Make the cards bigger", "add a notes field", "undo that": no brief, directions or skill plan, and no full run.
1. One line saying what you will change.
2. **Before editing**: `sh <this skill's folder>/scripts/snapshot.sh save <every file you will touch or create>` from the project folder.
3. Change only what was asked; keep the look (DESIGN.md, feel card) and the saved data's shape, or migrate it.
4. Check as in the light path, step 4.
5. Reply: what changed; `Say "undo" to put it back.`

**"Undo" / "go back"**: `snapshot.sh undo` (repeat to go further back), say which files came back, and that data saved in the browser is not rewound. Nothing to undo → say so; never rebuild from memory.
A follow-up that is really a new screen or a redesign is a normal run.

## Small jobs (light path)

The request calls itself small ("very simple", "quick", "small", "just a…") or only tweaks something existing (spacing, a colour, a label), it has no mode or dial flag, and it is not an audit: **this section is the whole run**. Load only `references/function.md` (not for a tweak), plus `references/reference.md` when it points at something to resemble.

1. Plan line first: `Small job: build it working → try it → check on desktop and phone. Say "full" for the whole process.`
2. No questions unless you cannot build without the answer. No directions, no new DESIGN.md (follow one that exists, and `CLAUDE.md`).
3. Build it **working**, not a picture of it (`references/function.md`), with at most one design skill and only if it will change the result. Editing files that already exist → `snapshot.sh save` them first, so "undo" works.
4. **Always check** (the `use:` line must say `"tested":true,"pass":true` for anything with items; "not tested" → add the hooks). A local HTML file: `sh <this skill's folder>/scripts/check-page.sh <file.html>`, then open both screenshots and fix what it or you find, and **run it again after fixing**: done only when it comes back clean, or you list what is left. Anything else: run it and look. Could not check → say so.
5. Reply: what changed, what it can do, how to open it, what is made up, what was not tried.

## Full runs: never skip

A full run is anything that is not the light path or an audit. With or without a person watching:
1. **Before the first edit**: the plan (above).
2. **While building**: `references/function.md`. With a reference: `references/reference.md`, after the stop above. Before editing files that exist: `scripts/snapshot.sh save` them.
3. **Before saying done**: `references/review-loop.md` and `references/states.md`.

## Arguments

Plain sentences are enough; everything below is optional.

`[mode] <request> [involvement] [effort] [--rounds N]`
- A mode name as the first word forces that mode.
- Dials (`references/dials.md`): `--hands-off | --checkins | --copilot`, `--quick | --standard | --max`. Default check-ins + standard, or what DESIGN.md's `## Buildr settings` says.
- `--rounds N` (or "N rounds") overrides the review rounds; `0` skips the loop.

## 0. Understand (always, before anything else)

1. **Project rules**: `CLAUDE.md`, `DESIGN.md` (settings, preferences, tokens, decision log), `PRODUCT.md`, `SPEC.md`, `.impeccable/`. **Project rules beat buildr.** If DESIGN.md sets a style, do not pick a new one.
2. **Platform & stack**: detect with `references/platforms.md`.
3. **Existing components**: what can be reused.
4. **Interpret** the request into one internal line: `mode · platform · surface (page/screen/flow/component/system) · audience · ambition (fix / improve / showcase) · reference (url / image / name / none, and how close) · constraints`. Read what is meant, not only what is said: "make it pop" on a dashboard is polish with hierarchy, not neon; "clean up the settings page" is redesign-light, keep behavior.
5. **Brief**: no DESIGN.md and the mode is build, redesign or flow → `references/brief.md`. Redesign: look at the current UI before asking. Hands-off: no questions, state the assumptions. Otherwise at most 3 questions plus the dials line, all in one message, then write DESIGN.md.

## 1. Skill plan

Build the plan from `references/catalog.md`: for each step the mode needs, take the best **installed** skill for that role (check the session's skill list and tools, no disk scan). Platform-specific beats general; an installed design skill not in the catalog is used when it fits the role better ("found installed"). A missing recommended skill → one `Tip:` line with its install command, then the fallback. Never install anything.

Show the plan (`references/guide.md`; with flags or a mode name, the technical block below), then go (co-pilot: wait for OK):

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

## 2. Modes (the steps each mode needs; §1 fills them with skills)

| Mode | When | Steps |
|---|---|---|
| **build** | new page, site, app, window or screen | ux-rules → directions or taste (§3) → *optional* mockup → components (§4) → build (impeccable) → motion (§5) → gate (§6) |
| **redesign** | existing UI, "make it better / modern / less generic" | critique the current UI (audit first, keep behavior) → ux-rules for the new direction → directions or taste → components → build → motion → gate |
| **component** | "add a X": one element inside an existing screen (table, modal, hero, nav…). A whole screen, window, panel or settings page is **build** | components → build in the house style → gate |
| **polish** | "polish", "make it feel better", "animate", "micro-interactions" | motion feel (emil-design-eng) → what to animate (design-motion-principles) → polish (impeccable) → gate. Quick effort or no animation on the platform (TUI): impeccable polish only, unless motion was asked for |
| **audit** | "review", "audit", "check", "what's wrong" | every installed critique/a11y/review skill that fits the platform + ponytail:ponytail-review on the page's existing code + `scripts/checks.js` + the review-loop rubric on screenshots. **Report only, change nothing, no loop.** One ranked list. |
| **mockup** | "show me options", "visual first" (an image to resemble is a reference, §3, not mockup) | image mockups (imagegen-frontend-web / -mobile) → user picks (hands-off: buildr picks) → code (image-to-code on web; build mode with the image as reference on native) |
| **flow** | a journey across screens: onboarding, checkout, sign-up, setup wizard | map the journey: steps, screens, entry/exit, failure paths (research skills when goals are fuzzy) → screens + shared components → show the map → build each screen via **build**, shared components first (co-pilot: approve each) → gate over the whole flow |
| **brand** | logo, brand kit, tokens, design system | brand visuals (brandkit) / tokens (design-system) / DESIGN.md (stitch-design-taste, impeccable) → directions when the dials say so → tokens into DESIGN.md |

Any mode: charts/dashboards → dataviz first; real wording → the copy skill; non-web platform → replace web-only steps as `references/platforms.md` says.

## 3. Direction

DESIGN.md already has a style → use it, skip this.
A reference to resemble → `references/reference.md`: its feel card is the direction; no taste pick (max effort: directions are 2–3 readings of the card).
Otherwise the dials decide (`references/dials.md`):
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

Only where it helps: design-motion-principles for what to animate, emil-design-eng for how it should feel. Respect reduced motion on every platform. Quick effort: skip unless asked.

## 6. Gate before saying done (all modes except audit)

Quick effort: steps 1, 4 (one round), 5 (if the involvement dial pauses there) and 7 only, plus a glance at the empty and error states.

1. **ponytail:ponytail-review** on the change.
2. **Accessibility** skill on what changed.
3. **Works and states**: use it as a person would (`references/function.md` §4), then `references/states.md` for each changed screen.
4. **Review loop**: `references/review-loop.md` — screenshots, `scripts/checks.js` measurements, critique, fix; rounds from the effort dial.
5. **Check-in** (check-ins, co-pilot): final screenshots + issues left, wait for OK.
6. **DESIGN.md**, if there is one (component and polish don't create it): tokens if changed; one decision-log line per real decision.
7. **Reply** as `references/guide.md` says; with flags or mode names include: mode, platform, dials, skills run (mark "found installed"), tips given, 21st ids, `Review: N rounds, checks: X found / Y fixed, M left`, what you did not check.

## Rules

- Invoke skills with the Skill tool by exact name. Read a skill's instructions only when its step comes.
- Fallbacks when a skill is missing (say so in one line): ux-rules or taste → impeccable alone; impeccable → agent-skills:frontend-ui-engineering; motion skills → keep motion minimal; critique/review skills → the review-loop rubric; nothing fits → do the step yourself with the review-loop rubric as the bar.
- Questions: hands-off asks none; otherwise at most 3 per message, and only at the pauses the involvement dial allows.
- Never two taste skills. Never pick a new style over DESIGN.md.
- Never install skills, MCPs or packages, add a paid service, API key or dependency without asking. Tips are one line, at most two per run.
- Long outputs: full-output-enforcement when generating whole pages.
