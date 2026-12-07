# /buildr — details

Interprets the request and navigates your installed design skills.
It picks the mode, plans the skill order, builds, then screenshots, measures and fixes its own output.

```
/buildr a pricing page for a SaaS app             → build
/buildr redesign the dashboard                    → redesign
/buildr add a testimonial carousel                → component (21st.dev first on web)
/buildr polish the nav and buttons                → polish / motion
/buildr audit                                     → report only, no edits
/buildr mockup a mobile onboarding flow           → images first, then code
/buildr flow checkout for a grocery app           → journey + screens, then build each
/buildr brand                                     → brand kit / tokens / DESIGN.md
/buildr settings window for my Tauri app          → build, desktop platform
/buildr build the stats screen --rounds 4         → 4 self-review rounds (default 2, 0 = skip)
/buildr build the stats screen --copilot --max    → approve the plan first, 3 review rounds
/buildr redesign the dashboard --hands-off --quick → no questions, 0-1 review rounds
```

Dials (`../skills/buildr/references/dials.md`):

| Dial | Flags | Default |
|---|---|---|
| Involvement (what pauses) | `--hands-off`, `--checkins`, `--copilot` | check-ins |
| Effort (how deep) | `--quick`, `--standard`, `--max` | standard |

Saved per project in DESIGN.md under `## Buildr settings`. A flag applies to one run unless you say "save" or "from now on".

Small jobs ("very simple", "quick", a tweak to something existing, no flags) take a light path: one plan line, build, check, report.

Steering (`../skills/buildr/references/control.md`): "skip motion", "use minimalist-ui instead", "just check it", `--plan` (shows the plan, changes nothing), "always use X" / "never use Y" (saved per project).

Directions: build, redesign, flow and brand can render 2-3 HTML boards side by side (`../skills/buildr/references/directions.md`). 3 at max, 2 at standard with check-ins or co-pilot, none at quick or at standard when hands-off.

**Working builds** (`../skills/buildr/references/function.md`): add, edit, remove, validated forms, data saved on the device with export/import; no dead buttons.

**Feel like this** (`../skills/buildr/references/reference.md`): from a URL (`sh skills/buildr/scripts/feel.sh <url>` measures colours, fonts, spacing, shapes and motion; needs Chrome, and Node 22+ for measurements) or an image. Feeling only unless you ask for a close match.

**Use test** (`../skills/buildr/scripts/use-test.mjs`, Node 22+): drives a built page through add, reload, edit, remove, reload using its `data-buildr` hooks.

**Change and undo**: follow-ups edit in place; `snapshot.sh save|undo|list` keeps copies in `.buildr/history/`, never touching git.

**Checks** (`../skills/buildr/scripts/checks.js`, no dependencies)
- Measures contrast, touch targets (44px at 480px wide or less, 24px above), horizontal overflow, clipped text, missing alt text and unnamed controls.
- Local page, desktop and phone, with screenshots: `sh skills/buildr/scripts/check-page.sh page.html` (needs Chrome).
- Shell: `node skills/buildr/scripts/checks.js contrast "#777" "#fff"` prints the ratio and AA/AAA flags.
- Browser: evaluate `checks.js`, then call `buildrChecks()` for a JSON report.
- Self-test: serve `skills/buildr/scripts/` over http, open `checks.test.html`, run `buildrChecksSelfTest()` in the console.

Catalog (`../skills/buildr/references/catalog.md`): maps each role to the first installed skill that fills it, with fallbacks. buildr suggests missing skills with one install line and never installs anything.

References: `../skills/buildr/references/dials.md`, `catalog.md`, `directions.md`, `platforms.md`, `brief.md`, `review-loop.md`, `states.md`.

`../examples/` holds three real runs: landing page, dashboard redesign (before/after) and a terminal UI polish. Routing tests live in `../evals/`.

With/without comparison: [COMPARISON.md](COMPARISON.md).
