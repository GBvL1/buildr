# Directions

Show visual options before committing to a style.

## When

| Dials | Directions |
|---|---|
| standard + check-ins/co-pilot | 2 |
| max | 3 |
| quick, or standard + hands-off | 0 |

Only for build, redesign, flow, brand. Skip when DESIGN.md already has a style and the user did not ask for new options.

## How

1. One distinct angle per direction: e.g. a different taste skill from the taste picker, or a different palette + type pairing from ui-ux-pro-max.
2. Write one static, self-contained HTML board each: `.buildr/directions/<n>-<name>.html`. No external deps except an optional Google Fonts link. Contents:
   - name + one-line idea
   - palette swatches with hex and role
   - type scale sample
   - a button, an input, a card
   - the key screen/hero of THIS product with real content (no lorem)
3. Same content on every board, so only the design differs.
4. Screenshot each at 1280 wide with the browser tool (file:// or a local static server). Present them together, with a 1-line pro/con each.
5. Native platforms: same HTML boards for tokens/type, plus imagegen-frontend-mobile for the key screen if installed. Label boards "tokens preview, not native rendering".

## Pick

- check-ins / co-pilot: the user picks, or mixes ("A's palette, B's type").
- hands-off: buildr picks by brief fit and says why in one line.

## After

- Write the chosen tokens + direction name into DESIGN.md (Tokens, Style direction, decision log).
- Delete `.buildr/directions/` unless the user wants to keep it.
- Git repo and `.buildr/` not in `.gitignore` → add it.
