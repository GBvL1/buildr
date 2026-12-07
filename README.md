# /buildr

Describe the screen or website you want. buildr helps you make it, checks it and fixes what it finds.

## See it work

![buildr shows a feel card, builds the page, then makes the cards bigger](docs/demo/demo.gif)

1. Ask for what you want, with something you like: "…make it feel like linear.app".
2. buildr shows a **feel card** and waits. Say OK, or "warmer", "calmer", "closer".
3. It builds a working page and tests it: add, edit, remove, reload.
4. Change it in plain words ("make the cards bigger"). "Undo that" puts it back.

Stills from that run: [feel card](docs/demo/0-feel-card.png) · [built](docs/demo/1-built.png) · [bigger cards](docs/demo/2-bigger.png).

## Install

You need [Claude Code](https://claude.com/claude-code). Chrome or Chromium lets buildr check its own pages. Type these in Claude Code:

```
/plugin marketplace add GBvL1/buildr
/plugin install buildr@buildr
```

The command is then `/buildr:buildr`. Examples below say `/buildr` for short; saying what you want in plain words also works.

It works on its own. Other design skills you have installed are used when they help.

## Start

Type this in Claude Code and answer the questions:

```
/buildr
```

Or just say what you want:

```
/buildr make a website for my bakery
/buildr my dashboard looks messy, make it clearer
/buildr is anything wrong with my sign-up page?
```

What it builds works: you can add, change and remove things, with your own photos where it makes sense, and they are still there after a reload.

Point it at something you like and it takes the feeling, not a copy:

```
/buildr a site for my bakery, make it feel like linear.app
/buildr redesign my dashboard like this screenshot: inspo.png
```

You can add how you like to work: "just do it", "check with me" or "step by step", and "quick" or "thorough".

It shows its plan before it starts, and you can steer it:

```
/buildr redesign the settings page --plan
skip the animation step
just check it
always use minimalist-ui in this project
```

Not sure you're ready? Type `/buildr setup`.

## Example

| Before | After |
|---|---|
| ![before](examples/dashboard/before.png) | ![after](examples/dashboard/after.png) |

## Good to know

- It asks before adding anything to your computer or project.
- It keeps your style choices in a file called `DESIGN.md`, so later changes match.
- Check made-up text and numbers before you publish.

Modes, flags, checks and tests: [docs/DETAILS.md](docs/DETAILS.md).

## What it runs and sends

- buildr is a set of instructions for Claude plus a few small checking and measuring scripts. It has no server, account or tracking, and collects no data.
- The page checker opens your local HTML file in headless Chrome and clicks its buttons to find broken ones. It saves screenshots in a `.buildr/` folder and removes its temporary files. If your page loads things from the internet, Chrome loads them.
- When you point it at a website to take the feel from, Chrome visits that site and measures its colours, fonts and spacing.
- Before changing existing files it keeps a copy in `.buildr/history/`, so "undo" works.
- It writes your project files, including `DESIGN.md`.
- It uses design skills and connectors you already have. A component search, such as 21st.dev, sends the search words to that service.
- It never installs anything without asking.

## Problems

- **`/buildr` is not found:** with the plugin install the command is `/buildr:buildr`.
- **"no Chrome found":** install Chrome or Chromium, or set `CHROME` to its path.
- **Too many steps:** add "quick" to your request.
- Anything else, including security problems: [open an issue](https://github.com/GBvL1/buildr/issues).

## Price

Free. Use it, change it, share it ([MIT license](LICENSE)). Paying is never required.
