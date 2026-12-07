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
- **Forms that must reach the owner** (sign-up, booking, contact, order): saving in the visitor's browser delivers nothing. Say so up front (SKILL.md rule 6). Until they pick a server or form service, the form shows an honest "not connected yet" note, with one clearly marked place to plug it in.

## 4. Photos

When the items are physical things (clothes, plants, books, recipes), let people add their own photo:
- A file field `accept="image/*"` (phones offer the camera). Optional, never required.
- Shrink in the browser to at most 800px, JPEG ~0.8, before saving.
- Store photos in **IndexedDB** (localStorage is too small), keyed by item id; delete with the item; include them in export and import as data URLs.
- No photo → a drawn placeholder (colour swatch or initial), same size. `alt` is the item's name.
- Samples use placeholders. Never stock or web images unless asked.

## 5. Test hooks

Mark these so the use test can drive the page (web only):

Only for a list of items the user manages. A sign-up, booking or contact form gets none (the test would fail it for having no list).

| Attribute | On |
|---|---|
| `data-buildr="add"` | the control that opens the add form (omit if the form is always visible) |
| `data-buildr="form"` | the add/edit `<form>` |
| `data-buildr="name"` | the main text input in it |
| `data-buildr="photo"` | the file input, if any |
| `data-buildr="save"` | its submit button |
| `data-buildr="item"` | each item's container, which shows the name (and the photo as an `<img>`) |
| `data-buildr="edit"` / `"remove"` | the controls inside an item |
| `data-buildr="confirm"` | the yes button of your own confirm dialog (`window.confirm` is answered automatically) |

## 6. Prove it

Web: `scripts/check-page.sh` clicks every button (**errors**, **dead controls**) and runs the **use test**: add → reload → edit → remove → reload. Fix every failure; "not tested" means the hooks above are missing, so add them. Elsewhere, or for what the test does not cover (filters, charts), try it yourself. Say in the reply what was tried and what was not.
