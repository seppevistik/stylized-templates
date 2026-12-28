---
name: Grok Dark
slug: grok-dark
description: Near-black, monochrome AI chat interface with hairline borders, pill-shaped composer, and quiet high-contrast type.
tags: [dark, minimal, monochrome, chat, ai]
mood: [calm, technical, sleek]
use_cases: [ai chat app, assistant interface, developer tool, dashboard]
color_scheme: dark
fonts: [Geist, Geist Mono]
source:
  type: description
  ref: "Grok-style chat UI: minimal dark monochrome look. Style only, no logos, brand assets or copy."
  captured: 2026-12-28
---

## Intent
Quiet, monochrome dark interface where content is the focus. No accent hue: hierarchy comes from brightness, hairline borders, and generous space. Choose it for AI chat, assistants, and tool UIs.

## Rules
- Page background is `--color-background`; panels and cards use `--color-surface`; hovered/raised items use `--color-surface-raised`.
- All borders are 1px solid `--color-border`; focused or hovered controls use `--color-border-strong`.
- No accent color. Primary action is light fill (`--color-primary`) with dark text (`--color-on-primary`).
- Buttons, chips, the composer, and avatars are pill-shaped (`--radius-pill`). Cards and inputs use `--radius-md`; large panels `--radius-lg`.
- No shadows except `--shadow-overlay` on floating menus and modals. No gradients.
- Secondary text uses `--color-muted`; primary text `--color-text`. Never pure white or pure black.
- Icons are 1.5px-stroke outline, `currentColor`.
- Semantic colors (`--color-danger`, `--color-success`) appear only for status text/dots.
- Spacing only from `--space-*`.

## Do
- Leave wide empty areas; center chat column at max 720px.
- Left-align assistant messages without bubbles; user messages in a `--color-surface` bubble.
- Use `--font-mono` for code and model names.

## Don't
- Don't add colored accents, glows, or glassmorphism.
- Don't use heavy font weights (above 600).
- Don't use drop shadows on cards.

## Typography
Load fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```
Body 15px/1.6 weight 400. Headings weight 500-600, letter-spacing -0.02em. Hero heading 40px. Small labels 13px. Code 13.5px `--font-mono`.

## Color usage
Background ~85% of area, surface ~12%, primary fill only on the single main action. Muted text on background has ~5:1 contrast.

## Layout & spacing
4px base. Chat column max 720px centered; sidebar 260px with `--color-border` right edge. Component padding `--space-3`/`--space-4`; section gaps `--space-8`+.

## Motion
Hover/focus transitions `--motion-duration-fast` ease; menus fade/translate 4px over `--motion-duration-base`. No bouncing.

## Components
- button: primary, secondary, ghost, icon, disabled.
- composer: pill message input with attach and send controls.
- message: user bubble and assistant message with actions.
- chip: suggestion pills and status badges.
- sidebar: conversation list nav.
- modal: dialog with overlay shadow.
- nav: top bar with text links and auth buttons.
- hero: centered prompt screen with suggestion chips.
- footer: compact legal footer.
- input: text field, textarea, select, error and disabled states.
- card: content, interactive and stat cards.
- menu: dropdown menu and tooltip.
- toggle: switch and segmented tabs.
- toast: status toasts with dot indicator.
- table: hairline data table.
