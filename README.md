# /buildr

Describe the screen or website you want. buildr helps you make it, checks it and fixes what it finds.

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

## Price

Free. Use it, change it, share it ([MIT license](LICENSE)). Paying is never required.
