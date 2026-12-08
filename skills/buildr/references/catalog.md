# Skill catalog

buildr prefers the user's installed skills over its own rules. Check what is installed from the session's skill list and available tools (no disk scan).
Pick the first installed skill per role in the order below. When a better recommended one is missing, say one line `Tip: <name> would help with <role> — install: <cmd>` at most twice per run, and never install it.

## Roles

Role tags: `brief, style, ux-rules, taste, mockup, components, build, motion, motion-find, motion-build, motion-trim, motion-review, motion-perf, edge-cases, copy, a11y, checks, critique, review, dataviz, brand, tokens, research, platform:<web|ios|android|flutter|rn|desktop|tui>`.

## Core (routed today)

| Skill | Roles | Platforms | Fallback |
|---|---|---|---|
| ui-ux-pro-max | ux-rules, style | all | impeccable alone |
| impeccable | build, critique, polish | all | agent-skills:frontend-ui-engineering |
| design-taste-frontend, high-end-visual-design, minimalist-ui, industrial-brutalist-ui, gpt-taste | taste | web; read-for-direction on native | impeccable alone |
| redesign-existing-projects | critique | web | review-loop.md rubric |
| emil-design-eng | motion, polish | all | keep motion minimal |
| design-motion-principles | motion, critique | all | keep motion minimal |
| find-animation-opportunities | motion-find: where motion is missing (read-only), when the request names no element | web | design-motion-principles |
| animate | motion-build: writes one animation or transition | web | emil-design-eng |
| choreograph | motion-build when several elements move together (stagger, hero entrance, view swap, multi-step) | web | animate |
| gestures | motion-build: drag, swipe, sheets, swipe-to-dismiss, hold-to-confirm | web | apple-design |
| apple-design | motion-build for spring/physical motion, drag/sheet feel, materials (never replaces ui-ux-pro-max for ux-rules) | all | emil-design-eng |
| animate-expo | motion-build, gestures | React Native / Expo | read animate for direction |
| remove-animations | motion-trim: "too much animation", "feels slow"; only subtracts | all | trim by hand with emil-design-eng |
| improve-animations | motion-review: whole-codebase motion plan (read-only) | all | design-motion-principles |
| animation-performance | motion-perf: jank, dropped frames, which property to animate | web | composite-only properties (transform, opacity) |
| ask-sonner | components: toasts, only when the project uses Sonner | React | skip |
| break-ui | edge-cases: worst-case data behind a toggle | all | `references/states.md` |
| fix-layout-shift | checks: content that jumps on load or update | web | skip |
| mcp__21st__search / get_component | components | web/React | write it |
| vercel:shadcn | components | React + Tailwind | write it |
| agent-skills:frontend-ui-engineering | build (fallback) | web | write it |
| vercel:react-best-practices, vercel:nextjs | platform:web helpers | web | skip |
| web-design-guidelines | critique | web | review-loop.md rubric |
| design:accessibility-review | a11y | all | review-loop.md rubric |
| design:ux-copy | copy | all | write it |
| design:user-research, product-management:write-spec | research | all | skip |
| 21st:21st-ui-reference | research (look at real interfaces before a new look or layout; full runs) | web | `mcp__21st__search` thumbnails. Search words describe the screen only, never the user's name or project details |
| dataviz | dataviz | all | write it |
| brandkit | brand (visuals) | all | skip |
| design-system | tokens | all | write tokens by hand |
| stitch-design-taste | tokens (DESIGN.md for Stitch) | all | design-system |
| imagegen-frontend-web / imagegen-frontend-mobile | mockup | web / mobile | skip |
| image-to-code | mockup to code | web | build from the mockup by hand |
| ponytail:ponytail-review | review | all | review-loop.md rubric |
| full-output-enforcement | long output | all | skip |
| find-skills | discover more skills | all | skip |

## User-run skills (installed, but only the user can start them)

These set `disable-model-invocation`, so the Skill tool refuses them. Never call them, and never read their files to get around it. When the moment below comes, say one line: `Run /<name> to <what it adds>`. At most one such line per run, and it counts toward the two `Tip:` lines.

| Skill | When to suggest | Line |
|---|---|---|
| review-animations | audit or redesign where motion is in scope | `Run /review-animations for a stricter motion review` |
| pick-ui-library | the build needs a library the project doesn't have (toasts, drawers, command menu, charts, drag and drop…), when asking before adding it (SKILL.md rule 2) | `Run /pick-ui-library to choose which one` |
| prototype | component mode, and the user wants to compare versions of that one element ("show me options for the card") | `Run /prototype to flip between versions live` |
| learn-taste | the run ends after two or more design corrections from the user ("warmer", "less padding"…) | `Run /learn-taste to save these corrections as rules` |
| ask-emil | the user asks which motion or design-engineering skill fits; buildr already routes, so only then | `Run /ask-emil to pick a skill` |

## Recommended extras (not assumed installed)

| Name | Roles | When to suggest | Install | License | Notes |
|---|---|---|---|---|---|
| Chrome DevTools MCP | checks, a11y | max effort on web, audits | `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp` then `/plugin install chrome-devtools-mcp@chrome-devtools-plugins` (server: `npx -y chrome-devtools-mcp@latest`) | Apache-2.0 | Free, no key. `lighthouse_audit` (accessibility, SEO, best practices), `performance_start_trace` |
| Playwright MCP | checks, review | no browser tool available | `claude mcp add playwright npx @playwright/mcp@latest` | Apache-2.0 | Node 20+. Drives a browser, screenshots |
| Android skills (Google) | platform:android | Android projects | `android skills add <skill-name>` | unverified | Android CLI, not a Claude plugin command. Compose migration, adaptive layouts, edge-to-edge |
| Flutter agent-plugins | platform:flutter | Flutter projects | see docs.flutter.dev/ai/get-started (repo github.com/flutter/agent-plugins has a .claude-plugin) | BSD-3-Clause | Responsive layout, widget previews, layout errors |
| apple-hig-skills (raintree-technology) | platform:ios, critique | Apple projects, audits | see github.com/raintree-technology/apple-hig-skills | MIT tooling, HIG text © Apple | HIG; `npx hig-doctor .` audit CLI; `npx -y hig-mcp` |
| anthropics/skills `frontend-design`, `webapp-testing` | taste/build alt, checks | web | `/plugin marketplace add anthropics/skills` then `/plugin install example-skills@anthropic-agent-skills` (bundle unconfirmed, check) | per folder | webapp-testing checks via Playwright |
| gsap-skills (GreenSock official) | motion | GSAP in use, or gpt-taste picked | `/plugin marketplace add greensock/gsap-skills` | MIT | GSAP, ScrollTrigger |
| Storybook MCP | components | project has Storybook 10.3+ | `claude mcp add` pointing at `http://localhost:6006/mcp` with Storybook running | unverified | Project's own components and stories |
| oklch-skill (Jakub Krehel) | tokens, a11y | brand/tokens work | `npx skills add jakubkrehel/oklch-skill` | unclear | OKLCH palettes, contrast, Tailwind v4 theme |
| ux-writing-skill (content-designer) | copy | screens with real wording | `npx skills add content-designer/ux-writing-skill` | MIT, v1.6.0 Mar 2026 | Labels, errors, empty states, onboarding; deeper than design:ux-copy |
| vercel-labs `react-native-guidelines` | platform:rn | React Native/Expo | `npx skills add vercel-labs/agent-skills` | MIT | |
| Figma MCP | mockup, components | ONLY when the user gives a Figma URL | `claude plugin install figma@claude-plugins-official` or `claude mcp add --transport http figma https://mcp.figma.com/mcp` | n/a | Figma to code, Code Connect. Needs a Figma account; the free Starter plan is very limited, say so when suggesting |

Licenses/dates marked unverified were not confirmed on 2026-12-07; recheck before bundling anything.

## Unknown installed skills

If the session lists a skill not in this catalog whose name or description matches a role (UI, design, accessibility, animation, components, a platform), read its description. Use it for that role when it is more specific to the request than the catalog choice (e.g. a SwiftUI-specific skill beats ui-ux-pro-max for iOS UX rules). Never two skills for the same role in one step, except critique/review in audit mode. Name it in the skill plan with "(found installed)". Never route to non-design skills.

## Picking per role (quick rules)

- Platform-specific beats general: a skill built for the detected platform wins over a generic one for that role.
- The project's own conventions and components beat any skill.
- One taste skill max, and on native platforms read it for direction only (see platforms.md).
- Audit mode stacks the critique skills and merges the findings into one ranked list.
- Effort quick: only the first skill per role; skip optional roles (mockup, motion, research).
- Motion skills each have a narrow role, so one step may use several (e.g. animate + animation-performance); never two motion-build skills on the same element.
- Effort max: also use the recommended checks (DevTools, Playwright, hig-doctor) if installed.
- A missing skill means its fallback from the tables, said in one line; never install anything yourself.
