# States & edge cases checklist

Every UI build must pass this before it is done. Check each item that applies to the screen; skip the ones that cannot apply and say so.

## Data states

- **Empty**: first run, no results, cleared/filtered to nothing. Says why it is empty and what to do next.
- **Loading**: skeleton or spinner in the final layout position; no layout shift when data arrives.
- **Error**: shown inline, next to what failed; says what happened and how to recover (retry, edit, contact).
- **Success / confirmation**: visible feedback for actions that change state; does not block the next step.
- **Partial data**: some fields or sections missing or still loading; the rest still renders.

## Content stress

- **Very long text, names, numbers**: truncate or wrap on purpose (line clamp, tooltip for full value); numbers do not overflow their container.
- **0 / 1 / many items**: lists handle zero (empty state), one (no plural bugs), and many (pagination or virtualization).
- **Missing images and avatars**: fallback (initials, icon, placeholder) with the same size and shape.
- **Realistic content**: never lorem ipsum. Use plausible domain data (real-looking names, prices, dates).

## Environment

- **Narrow / mobile and wide widths**: layout works at phone width and at a very wide desktop width. Desktop apps: window resize keeps the layout usable at minimum and maximum size.
- **Dark mode**: if the platform or project supports it, every state above works in both themes.
- **Offline / slow network**: requests show progress, time out with a clear message, and do not lose user input.
- **Permissions denied**: camera, location, notifications, file access, or similar: the UI explains the denial and offers a path forward.
- **i18n**: text can grow about 30% longer without breaking layout; RTL layout if the product needs it; number, date and currency formats follow the locale.

## Input & access

- **Keyboard-only use**: every action reachable by keyboard, with a visible focus indicator.
- **Tab order**: follows the visual and logical reading order.
- **Screen reader**: labels, roles and states announced correctly (dialogs, buttons, form errors, live regions).
- **Touch targets**: at least 44pt on mobile, 24px on web.
- **Reduced motion**: `prefers-reduced-motion` (or the platform equivalent) turns off non-essential motion.
- **Contrast**: AA minimum, 4.5:1 for text and 3:1 for large text and UI components.

## Platform-agnostic note

The same checklist applies to native and non-web UI (SwiftUI, Jetpack Compose, WPF, egui, terminal UIs, and others). Use the platform's own equivalents: VoiceOver, TalkBack or Narrator for screen readers; Dynamic Type for text scaling; terminal width and resize for TUIs; the platform's reduced-motion and contrast settings.
