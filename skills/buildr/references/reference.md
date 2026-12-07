# Feel like this

When the request points at something to resemble: an image or screenshot, a URL, "like Linear", "the feel of my old site", "in the style of this".

## 1. How close

Read it from the request:
- **Feeling** (default): take the mood, never the thing. Words: "like", "feel", "vibe", "inspired by", "in the spirit of".
- **Close match**: only when asked ("copy", "match exactly", "same layout", "recreate") or when it is clearly the user's own site or product (their domain, "my old site", their screenshot of their app).
- Unsure → feeling, and say "say 'closer' to follow it more tightly".

## 2. Capture

- **URL**: `sh <skill>/scripts/feel.sh <url>` → desktop and phone screenshots plus measured colours, fonts, sizes, spacing, radii, shadows and motion. Open both screenshots. Blocked or no Chrome → use the browser tools to look; nothing works → say so and ask for a screenshot.
- **Image**: look at it closely; you have no measurements, so say colours are estimates.
- **A name only** ("like Stripe"): use what you reliably know about its look; with a browser available, capture its home page.
- Several references → one card per reference, then say which part comes from which.

## 3. Feel card

Write it for the user, short lines in plain words; measurements back each line where you have them. **Then stop and wait** for OK or changes ("warmer", "calmer", "denser", "closer", or their own words), ending your turn with no project file written. It replaces the direction pick. Only "just do it" / `--hands-off` skips the stop. After a change, show only the lines that changed, then build (no second stop unless they ask).

```
Feel: calm, precise, expensive
Colour: near-black on off-white, one cold blue accent used only for actions
Type: tight geometric sans, big confident headings, small quiet labels (ratio ~1.25)
Density: airy; wide margins, few things per screen
Shape: soft 8px corners, hairline borders, almost no shadow
Imagery: product screenshots, no photos of people
Motion: short and quiet, fades and small slides, ~200ms ease-out
Voice: short, confident, no exclamation marks
Leaving behind: <their 3–5 signature moves>
```

**Signature moves** are what would make someone name the source: the hero's composition, a special graphic (a gradient ribbon, a blob, a glow), a distinctive headline treatment, a stat or badge in a particular spot, framing lines, a sidebar-plus-list app layout. Name them, and (feeling only) use **none** of them.

## 4. Blend

The request decides **what** it is, who it is for and what it does (`references/function.md`); the card decides **how it feels**. When they conflict, the request wins: a playful brief keeps playful copy in a calm reference's colours; a dense data tool stays dense in an airy reference's palette.

Feeling only:
- **Lay out from the content first.** Decide the page structure from the job (`function.md` §1) as if there were no reference: what this person needs to see first. Only then dress it in the card.
- Take: mood, colour relationships and roles, type character and scale ratio, spacing rhythm, shape language, motion character, tone of voice.
- Change: build a new palette with the same relationships (shift hue or lightness), use free fonts with the same character instead of their licensed ones, a layout made for this content.
- Never take: their text, logo, name, images, icons, illustrations or a layout someone would recognise as theirs.

Close match: follow layout and proportions as asked; still never copy their logo, trademarks, images or text unless it is the user's own.

## 5. Record and reply

- DESIGN.md (when the run writes one): the card under the direction, with the reference and how close. The card replaces the taste pick in §3; at max effort, directions are 2–3 readings of the same card.
- **Copy check before saying done** (every path, light path too): take each `Leaving behind:` item in turn and look for it in your screenshot (a renamed version counts: their ID codes with your letters is still their ID codes). Then look at your screenshot next to the reference. Would a stranger say "that's their page with other words"? Any signature move present, or the same arrangement top to bottom → major: change the structure, not just colours. Also check it still feels like the card.
- Reply: the card, then one line each: **taken** and **not taken**.
