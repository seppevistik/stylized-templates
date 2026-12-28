---
name: Instagram Light
slug: instagram-light
description: Clean photo-first social app UI, light theme: hairline dividers, system sans at 14px, single blue action color, gradient story rings.
tags: [social, light, minimal, feed, mobile]
mood: [friendly, clean, content-first]
use_cases: [social feed, profile page, photo sharing app, mobile app]
color_scheme: light
fonts: [system-ui]
source:
  type: description
  ref: "Instagram-style social app UI, light mode. Style only, no logos, brand assets or copy."
  captured: 2026-12-28
---

## Intent
Content-first social UI: chrome stays neutral so photos carry the color. One blue for actions, one red for likes/alerts, and a gradient ring reserved for stories. Light theme: white canvas with light-gray hairlines.

## Rules
- Page background `--color-background`; subtle fills (inputs, cards) `--color-surface`; chips, secondary buttons, avatar placeholders `--color-surface-raised`.
- Dividers and field borders are 1px solid `--color-border`; focused fields use `--color-border-strong`.
- Only one action color: `--color-primary` for Follow/Log in/Post. Hover `--color-primary-hover`.
- Likes use `--color-like` (filled heart). Notification badges and destructive text use `--color-danger`.
- Buttons: `--radius-md`, weight 600, 14px, padding 7px 16px, no border. Secondary buttons fill `--color-surface-raised`.
- Text inputs: 12px text, `--radius-sm`, 1px border. Search input: no border, `--radius-md`, `--color-surface-raised` fill.
- Avatars are circles (`--radius-full`). Story avatar is 66px with a 2px ring: `linear-gradient(45deg, --color-story-start, --color-story-mid, --color-story-end)`; seen stories use a 1px `--color-border-strong` ring. A 2-3px gap in `--color-background` separates ring and photo.
- Icons: 24px, 2px outline stroke, `currentColor`; liked/active icons are filled or heavier.
- Feed column max 470px. Post media is edge-to-edge with `--radius-sm` at most.
- Floating dialogs: `--radius-lg`, rows split by hairlines, `--shadow-overlay`. No other shadows.
- Usernames are weight 600 inline with body text; all other text weight 400.
- Muted text (timestamps, counts, placeholders) uses `--color-muted`.

## Do
- Keep layouts sparse and single-column; let media dominate.
- Use gradient only for story rings.
- Show counts as plain text ("1,284 likes").

## Don't
- Don't add card shadows, extra accent colors, or rounded media corners above `--radius-sm`.
- Don't use weights above 700 or font sizes above 20px in app chrome.
- Don't use the story gradient for buttons or text.

## Typography
System font stack, no web font needed: `--font-body`. Base 14px/18px weight 400. Secondary text 12px. Titles 20px weight 400 (profile name) or 600 (labels). Letter-spacing normal.

## Color usage
Neutrals take ~95% of the screen; blue appears on the single primary action per view; red appears only on like hearts, badges, and destructive actions.

## Layout & spacing
4px grid with `--space-*`. Feed 470px wide, centered; profile header 640px. Bottom tab bar 50px high. Row padding `--space-3`.

## Motion
Hover/press changes use `--motion-duration-fast` (opacity or background). Sheets and menus fade over `--motion-duration-base`. No bounce, except an optional quick scale on heart tap.

## Components
- button: follow, message, link, disabled.
- input: login fields, error, search.
- story-ring: gradient avatar rings.
- post-card: feed post with actions.
- tab-bar: bottom navigation.
- profile-header: avatar, stats, actions.
- comment: comment rows and composer.
- modal: action sheet / confirm dialog.
- badge: notification counts and tags.
