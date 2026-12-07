# With and without buildr

Prompt: "Create a very simple website that visualizes my wardrobe". Claude Sonnet, headless, with no other add-on skills or connectors, three runs each (2026-12-07).

| Average of 3 runs | Plain Claude | `/buildr` (light path) |
|---|---|---|
| Hard-to-read text (390px) | 6 | 0 |
| Too-small tap targets (390px) | 16 | 0 |
| Unnamed form fields or buttons | 2.7 | 0 |
| Time | 14 s | 27 s |
| API cost | $0.06 | $0.11 |
| Add/remove items in the page | in the 2 viewed | not in the 1 viewed |

| Without | With |
|---|---|
| ![without](comparison/without-buildr.png) | ![with](comparison/with-buildr.png) |

Read it fairly:
- The counts come from buildr's own checker, which buildr also uses to fix its work. They show the checks get applied, not that the design is better.
- One simple prompt, one model, three runs. Nobody blind-rated the looks.
- Plain Claude was faster, cheaper and offered more features.
