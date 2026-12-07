# Review loop

Run after the build, before saying done. Rounds come from the effort dial (`references/dials.md`): quick 0-1, standard 2, max 3. `--rounds N` (or "N rounds" in the request) overrides; `--rounds 0` skips the loop (say so in the reply). Audit mode never loops: it reports.

## One round

1. **Run it** the way `references/platforms.md` says for this platform. Cannot run → say so in one line, then do the critique on the code and stop after one round.
2. **See it.** Capture every screen you changed:
   - Web / Tauri / Electron: desktop (1440 wide) and mobile (390 wide); dark mode too if the project supports it.
   - Mobile native: one phone size; dark mode if supported; largest Dynamic Type / font scale once.
   - Desktop native: default window size and a narrow resize.
   - TUI: 80x24 and 120x40.
   Also capture one non-happy state from `references/states.md` (empty or error) per screen.
   - How: browser tools; or to save PNGs, headless Chrome `--headless --screenshot=out.png --window-size=1440,900 <url>` (it won't go narrower than ~500px: put the page in a 390px iframe).
   - TUI: drive it with piped input or `script`, with `COLUMNS`/`LINES` set, and save the text output.
   - Let entrance animations finish before capturing or measuring (or emulate reduced motion), else contrast reads false.
2b. **Measure.**
   - Web (incl. Tauri/Electron dev server): at each captured width, inject `scripts/checks.js` (path relative to the buildr skill folder) into the page with the browser's JavaScript tool: read the file, then evaluate `<file contents>; buildrChecks()`. It returns JSON `{contrast[], targets[], overflow[], names[]}`; `check-page.sh` also adds a click-through `smoke {errors[], dead[]}`. Every finding is `major` in the rubric.
   - Local HTML file (no browser tool needed): `sh <skill>/scripts/check-page.sh <file.html>` screenshots and measures at 1440 and 390.
   - Dev server without a browser JS tool: add `<script src=checks.js>` to a temporary copy, write `buildrChecks()` into the DOM and use headless Chrome `--dump-dom`.
   - TUI: skip colour contrast when the terminal owns the colours.
   - Native: check token colour pairs from DESIGN.md with `node <skill>/scripts/checks.js contrast <fg> <bg>`, and check target sizes against the platform minimum (44pt iOS, 48dp Android, 24px web/desktop) by reading the layout code.
   - Max effort, extra: Lighthouse accessibility audit via the Chrome DevTools MCP if connected (`mcp__chrome-devtools__*`); else axe-core if already in the project's `node_modules` (inject `node_modules/axe-core/axe.min.js`, run `axe.run()`); else one line suggesting Chrome DevTools MCP (see catalog). Never download anything unasked.

3. **Critique against DESIGN.md's brief**, not taste in the abstract. Look at the screenshot as a user first: what do you see first, second, third? Is that the right order for the job in the brief? Then score each rubric line `ok / minor / major`:

| Area | Major when |
|---|---|
| Hierarchy | the primary action or key number is not the first thing seen; two things compete for first |
| Layout & spacing | spacing not on the scale; uneven rhythm; things touching edges; misaligned columns |
| Typography | more than ~3 sizes per screen without reason; weak contrast between levels; lines over ~75 chars |
| Color | contrast below AA; color carries meaning alone; accent used on more than one job |
| States | an applicable state from states.md is missing or broken |
| Copy | vague labels ("Submit", "Click here"), jargon, errors that don't say what to do |
| Platform fit | breaks the platform guideline (HIG / Material / Fluent / GNOME / terminal norms) or looks like a web page in a native app |
| Motion | animation without purpose, blocks input, ignores reduced motion |
| Generic | looks like a template: centered-everything, stock gradient hero, identical card grid, emoji icons, placeholder text |
| Works | a control errors or does nothing; data lost on reload; a form accepts bad input silently (`references/function.md`) |
| Feel (with a reference) | does not feel like the feel card, or something from its "never take" list slipped in |
| Brief fit | doesn't feel how the brief says it should feel |

4. **Fix** every `major`, then the cheapest `minor`s. Measure again after the last fix; never report a check result from before an edit. Keep fixes in the house style; no new dependencies.
5. **Stop early** when a round finds no `major` and the brief-fit line is `ok`. Otherwise start the next round, until the round budget is used.

## After the last round

- Unfixed `major` issues go in the reply, each with one line on why it stayed.
- Append one decision-log line to DESIGN.md for each real design decision made in the loop.
- Reply line: `Review: N rounds, checks: X found / Y fixed, M issues left (listed)`.
- Check-ins / co-pilot: show the final screenshots and remaining issues and wait for OK before writing the decision log as final.
