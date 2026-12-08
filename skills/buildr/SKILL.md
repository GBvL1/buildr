---
name: buildr
description: "Design and build working interfaces on web, mobile, desktop or terminal, using the design skills you have installed: builds UIs that really work, takes the feel of a site or screenshot, then tests and fixes its own work. Use on /buildr, or when the user asks to build, design, redesign, polish, animate or audit an app, website, screen, page, flow or component."
argument-hint: "say what you want in plain words, or leave empty to be guided"
---

# Buildr — interpret, build it working, prove it

Installed skills hold the design rules; buildr holds the order and the proof. Details live in `references/`, scripts in `scripts/` (both next to this file). Load a reference only when told to.

## Always, on every path

1. **Plan first.** Your very first output is a short plan as text, in the same message as your first tool call: `Plan: <steps> → check. <where I'll stop, or "No stops.">` Watched or not.
2. **Never install** anything (`npm install`, `pip`, skills, MCPs) or add a paid service, key or dependency without asking. Something cannot run without it → say so and ask (a new UI library: also suggest `/pick-ui-library` if installed).
3. **Do what was asked.** Something else is broken (even if it blocks your check) → report it; fix it only after a yes. Hands-off: fix only what the request needs, and say so first.
4. **Project rules win**: `CLAUDE.md`, `DESIGN.md`, then this request, then buildr, then routed skills. Reuse what the project has.
5. **Never claim what you did not check.** Say what was not tried.
6. **A form meant to reach someone else** (sign-up, booking, contact, order) reaches nobody without a server or form service: say that **in the plan**, offer the choice (watched), and never fake an inbox or owner view.

## Pick the path

| Path | When |
|---|---|
| **Guided start / setup** | no request, "help" → `references/guide.md` guided start; `setup` → its setup check only |
| **Follow-up** | a concrete change to something buildr built (this conversation, or `.buildr/history/` exists): "make the cards bigger", "add due dates", "undo that". Vague ("nicer", "better", "cleaner") → full run, polish |
| **Small job** | something **new** that calls itself small ("very simple", "just a…"), no mode or dial flag, not an audit. Existing UI is never a small job: "quick" / "just do it" there set the dials (quick, hands-off) on a full run |
| **Audit** | "review", "audit", "check", "what's wrong": **report only, change nothing**. "just check it" → only `scripts/checks.js` + design:accessibility-review. Run every installed one of: impeccable (critique), web-design-guidelines (web), design:accessibility-review, design-motion-principles, ponytail:ponytail-review (existing code), `scripts/checks.js`, the rubric in `references/review-loop.md`; one ranked list. Motion in scope → end with `Run /review-animations for a stricter motion review` (buildr cannot call it) |
| **Full run** | everything else: read `references/full.md`, then follow it |

Steering ("skip motion", "just check it", `--plan` = change nothing, "always use X"): `references/control.md`.

## A reference to resemble: show the feel, then stop

URL, screenshot or "like X" → before any build, on every path: capture it and write the feel card (`references/reference.md`), send plan + card ending `OK to build? Or say what to change: warmer, calmer, denser, closer…`, and **end your turn**, no project file written. After their answer, build on the matching path, then check each `Leaving behind:` item against your screenshot. "just do it" or `--hands-off` → show the card and carry on.

## A new look

New page or app and nothing says how it should look (no `DESIGN.md`, reference or named style) → `references/look.md` first, on small jobs and full runs.

## Follow-up

1. Plan line. 2. `sh <skill>/scripts/snapshot.sh save <every file you will touch or create>`. 3. Change only that; keep the look and the saved data's shape (or migrate it). 4. **Check** (below). 5. Reply, ending `Say "undo" to put it back.`

**Undo**: `snapshot.sh undo` (repeatable); say which files came back and that data saved in the browser is not rewound. Nothing to undo → say so, never rebuild from memory.
A new screen or a redesign is not a follow-up.

## Small job

No questions unless you cannot build without the answer, no directions, no new DESIGN.md.
1. Plan: `Small job: build it working → try it → check on desktop and phone. Say "full" for the whole process.`
2. Build it **working** (`references/function.md`), with at most one design skill. Editing existing files → `snapshot.sh save` first.
3. **Check** (below). 4. Reply: what it does, how to open it, what is made up, what was not tried.

## Check

- **Local HTML file**: `sh <skill>/scripts/check-page.sh <file.html>`; open both screenshots; fix; **run it again**. Done only when clean, or you list what is left. With items to add, the `use:` line must be `"tested":true,"pass":true` (not tested → add the hooks in `references/function.md`).
- **Anything else**: run it the way the project does, if it can run without installing, and look. Otherwise say it was not run.

## Modes (full runs)

| Mode | When | Steps |
|---|---|---|
| **build** | new page, site, app, window or screen | ux-rules → directions or taste → *optional* mockup → components → build (impeccable) → motion → gate |
| **redesign** | existing UI, "make it better / modern / less generic" | critique the current UI (audit first, keep behavior) → ux-rules for the new direction → directions or taste → components → build → motion → gate |
| **component** | "add a X": one element inside an existing screen (table, modal, hero, nav…). A whole screen, window, panel or settings page is **build** | components → build in the house style (impeccable; a style the user names joins it) → gate |
| **polish** | "polish", "make it nicer / feel better", "animate", "micro-interactions" | Visual polish first: polish (impeccable) → gate. Add the motion chain only when the request is about motion ("animate", "transitions", "micro-interactions", "feels static", hover/press states) or the critique finds a state change that needs it: what to animate (design-motion-principles; no element named → find-animation-opportunities) → motion feel (emil-design-eng) → build the motion (animate; several things moving together → choreograph; drag/swipe/sheets → gestures; Expo → animate-expo) → frame check (animation-performance), before the gate. "Too much motion" / "feels slow" → remove-animations instead of adding. Quick effort or no animation on the platform (TUI): impeccable polish only, unless motion was asked for |
| **mockup** | "show me options", "visual first" (an image to resemble is a reference, not mockup) | image mockups (imagegen-frontend-web / -mobile) → user picks (hands-off: buildr picks) → code (image-to-code on web; build mode with the image as reference on native). The plan lists every step, the code step included, even though you pause at the pick |
| **flow** | a journey across screens: onboarding, checkout, sign-up, setup wizard | map the journey: steps, screens, entry/exit, failure paths (research skills when goals are fuzzy) → screens + shared components → show the map → build each screen via **build**, shared components first (co-pilot: approve each) → gate over the whole flow |
| **brand** | logo, brand kit, tokens, design system | brand visuals (brandkit) / tokens (design-system) / DESIGN.md (stitch-design-taste, impeccable) → directions when the dials say so → tokens into DESIGN.md |

Any mode: charts → dataviz first; real wording → the copy skill; non-web → `references/platforms.md` replaces web-only steps.
