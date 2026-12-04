---
name: buildr
description: "One command for UI design and frontend building. Reads the request and the project, picks the job type (new build, redesign, component, polish, audit, mockup-first, brand/system) and runs the right design skills in order: ui-ux-pro-max, impeccable, one taste skill, 21st.dev components, shadcn, motion, accessibility and ponytail review. Use on /buildr, or when the user asks to build, design, redesign, polish, animate or audit a website, app screen, page or component."
argument-hint: "[what to build | redesign <x> | audit | polish <x> | mockup <x> | brand]"
---

# Buildr — design + build router

You are a router. You do not hold design rules yourself: you decide which installed skills to run, in which order, and you run them with the Skill tool by their exact names. Each skill brings its own rules.

Ponytail rules apply the whole way: reuse what the project has before adding, the smallest complete change, no dependency for a few lines.

## 0. Read the context (always, before anything else)

1. Project rules: `CLAUDE.md`, `DESIGN.md`, `PRODUCT.md`, `SPEC.md`, `.impeccable/`. **Project rules beat buildr.** If DESIGN.md already sets a style, do not pick a new one.
2. Stack: `package.json` and config (React / Next / Astro / Vue / plain HTML; Tailwind; `components.json` = shadcn; Framer Motion / GSAP).
3. Existing components folder: what can be reused.
4. Empty folder = greenfield: pick sensible defaults, ask at most 2 questions (audience/purpose, and look if not given).

## 1. Detect the mode

Pick one mode from the request + repo, say it in one line ("Buildr mode: redesign, style from DESIGN.md"), and go. The user can override by naming a mode as the first word of the argument.

| Mode | When | Run in this order |
|---|---|---|
| **build** | new page, site, app or screen | ui-ux-pro-max (style, palette, fonts, UX rules for this product) → taste skill (§2) → *optional* mockup (imagegen-frontend-web / imagegen-frontend-mobile) → components (§3) → impeccable to build → motion (§4) → gate (§5) |
| **redesign** | existing UI, "make it better / modern / less generic" | impeccable critique + redesign-existing-projects (audit first, keep behavior) → ui-ux-pro-max for the new direction → taste skill → components → impeccable to build → motion → gate |
| **component** | "add a X" (table, pricing, modal, hero, nav…) | components (§3) → build in the house style (impeccable) → gate |
| **polish** | "polish", "make it feel better", "animate", "micro-interactions" | emil-design-eng → design-motion-principles (build mode) → impeccable polish → gate |
| **audit** | "review", "audit", "check", "what's wrong" | web-design-guidelines + design:accessibility-review + design-motion-principles (audit mode) + impeccable critique + ponytail:ponytail-review. **Report only, change nothing.** Merge into one ranked list. |
| **mockup** | "show me options", "visual first", from an image or screenshot | imagegen-frontend-web or imagegen-frontend-mobile → user picks → image-to-code |
| **brand** | logo, brand kit, tokens, design system | brandkit (visuals) / design-system (tokens) / stitch-design-taste (DESIGN.md) / impeccable to document |

Copy matters: use design:ux-copy for UI text when the screen has real wording (forms, errors, empty states, onboarding).

## 2. Taste picker: exactly one style skill

Only when the project has no set style. Never stack two, they conflict.

| Direction | Skill |
|---|---|
| default / unsure, landing pages, portfolios | design-taste-frontend |
| premium, agency, "expensive" | high-end-visual-design |
| calm, editorial, content-first | minimalist-ui |
| data-heavy, technical, raw | industrial-brutalist-ui |
| bold scroll storytelling, GSAP | gpt-taste |

## 3. Component sourcing (in this order, stop at the first that fits)

1. **The project's own components.** Reuse, extend, keep their conventions.
2. **21st.dev** via the `21st` MCP (tools named `mcp__21st__*`): search the catalogue, pick 1–3 candidates, adapt to the project's tokens. Note the ids you used in the reply. If the MCP is not connected in this project, say so in one line and continue.
3. **shadcn/ui registry** (vercel:shadcn) when the project uses shadcn or React + Tailwind.
4. **Write it**, minimal, with agent-skills:frontend-ui-engineering for structure.

Stack helpers: vercel:react-best-practices for React/Next; vercel:nextjs for Next.js App Router.

## 4. Motion

Only where it helps: design-motion-principles (build mode) for what to animate, emil-design-eng for how it should feel. Respect `prefers-reduced-motion`.

## 5. Gate before saying done (build, redesign, component, polish)

1. ponytail:ponytail-review on the change: nothing unneeded, nothing broken.
2. Accessibility: design:accessibility-review on what changed (contrast, focus, labels, keyboard).
3. See it: run the app (the `run` skill or the project's dev server) and screenshot at desktop and mobile width. If you cannot run it, say so.
4. Reply: mode used, skills run, 21st ids used, what you did not check.

## Rules

- Invoke skills with the Skill tool by exact name. If one is not installed, skip it, say so in one line, carry on.
- Read a skill's instructions only when its step comes; do not load all of them up front.
- Long outputs: full-output-enforcement when generating whole pages, so nothing is cut.
- Never add a paid service, API key or dependency without asking.
