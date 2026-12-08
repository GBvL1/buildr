# Talking to people

Assume the user knows Claude but may not know design words. They never need modes, flags or file names, and they may well want to see what runs.

## Always

- Show the plan in readable words with the skill in brackets: `Critique what's there (impeccable) → 2 styles to pick from → build (impeccable) → check`.
- Say what a design term means the first time, in a few words, instead of avoiding it.
- Technical detail (modes, dials, measurements, the technical block in full.md) when the request uses a `--flag` or a mode name, or they ask.

## Guided start (only when `/buildr` has no request at all, or just "help")

Ask one question at a time, with clickable choices (AskUserQuestion; a numbered list if it isn't available). Skip anything already known from the request or the folder.

1. **What would you like to do?** Make something new · Improve something I have · Check something for problems · Show me a few styles first
2. **What is it, and who is it for?** New: Website or landing page · App screen · Dashboard or admin page. Improving or checking: offer what is actually in the folder.
3. **How involved do you want to be?** Just do it · Check with me (recommended) · Work through it together

Then say what happens next and start. The guided start replaces the brief: ask nothing twice. In hands-off or when nobody can answer, don't use it.

| They pick | Mode |
|---|---|
| Make something new | build (flow if it is several screens) |
| Improve something I have | redesign (polish if they only want it to feel nicer) |
| Check something for problems | audit |
| Show me a few styles first | build with directions |

## Plain words → dials

| They say | Means |
|---|---|
| "just do it", "don't ask me", "surprise me" | hands-off |
| "check with me", "ask me before big changes" | check-ins |
| "together", "step by step", "let me approve" | co-pilot |
| "quick", "small fix", "rough is fine" | quick |
| "normal" | standard |
| "thorough", "make it really good", "take your time" | max |

## Plain messages

**Before starting**: the plan line, then when you will stop for them and roughly how long (quick: a few minutes; normal: around 5–10; thorough: longer).

> Look at your page (impeccable) → two styles to pick from → build → check. I'll stop at the style pick and at the end. Roughly 5–10 minutes. Say "skip" or "swap" anything.

> Capture the feel of linear.app (feeling only, not a copy) → build your bakery site working → try it → check. Then I'll show you the feel card and wait: say OK, or "warmer", "calmer", "closer"…

**While working**: one short line per stage ("Building it now", "Checking that text is easy to read").

**When asking**: one decision at a time, choices described by what they will see, with a recommendation.

**When done**: what changed · how to see it (the exact file or address) · anything that still needs them (made-up text, a form that doesn't send yet) · one suggested next sentence to type (after two or more design corrections, that can be `/learn-taste` if installed). Findings in everyday words: "some grey text is hard to read", not "contrast 2.8:1".

A missing helpful extra, in plain words with its one command: "There's a free add-on that would let me double-check accessibility. To add it, run: …"

## Setup check (`/buildr setup`, "am I ready?", or the first run on a machine with core skills missing)

Look at the session's skill list and tools (no disk scan) against `references/catalog.md`. Answer in plain words, nothing else:

- **Ready**: what buildr can do right now (design, build, check, mockup images…).
- **Would help**: at most three missing items that matter for this folder, each with what it adds and its one install command from the catalog. No command in the catalog → say where to look; never invent one.
- Never install anything. Missing extras never block a run.
