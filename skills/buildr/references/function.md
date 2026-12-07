# Make it work

Every build is a working tool, not a picture of one. Applies to every mode that writes UI, the light path included (scaled down, never skipped).

## 1. Find the job

From the request, name in one line: the **main thing** (wardrobe → clothing items), what people **do** with it, and what they **see** about it.
- Do: add, edit, remove; plus what the domain implies (mark worn, favourite, move between lists, check off).
- See: list or grid, filter and search when there could be more than ~10, the numbers the request asks for ("visualize" → counts and charts that update live).
- "Very simple" means fewer features, never fake ones: add, edit, remove and one view.

## 2. The bar

- **Every visible control works.** No button, link or menu that does nothing. Not built yet → don't show it.
- **Changes show at once** everywhere they matter: lists, counts, charts, empty states.
- **Forms**: labels, sensible defaults, required fields checked, errors next to the field saying what to fix, Enter submits, focus goes somewhere sensible after.
- **Remove** asks once or offers undo.
- **Saved** (see 3), so a reload keeps the user's data.
- **Starts useful**: a few realistic sample items, clearly marked as samples, with one action to clear them. After deleting everything: an empty state that says how to add the first one.
- **Their data, their words**: names and values the user types are shown as text, never as HTML.

## 3. Where data lives

Default: on the device, no account, no server.
- Web: `localStorage` under one key with a version (`app-name:v1`), read on load, written on every change; **export and import as a JSON file** so data can move; corrupt or missing data falls back to samples without crashing.
- Native: the platform's simple store (UserDefaults or a JSON file, DataStore or Room, a JSON file next to the app, a local SQLite already in the stack).
- A real backend (accounts, sharing, many devices, payments) only when the request needs it: say what it adds and ask. Hands-off: build it local and say what a backend would add.
- Never put keys or secrets in the page.

## 4. Prove it

After building, use it like a person would, at least once: add an item, edit it, remove it, filter, reload, check it is still there. Web: `scripts/check-page.sh` clicks every button and reports **errors** and **dead controls**; fix both (a deliberately inert control is a bug too). Say in the reply what you tried and what you did not.
