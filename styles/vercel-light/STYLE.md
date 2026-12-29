---
name: Vercel Light
slug: vercel-light
description: Vercel's Geist design system in light mode, the look of the Vercel dashboard. Monochrome near-black (#171717) on white and #fafafa, hairline 1px alpha rings instead of borders, Geist Sans with tight negative tracking on headings, 6px controls at 32/36/40px, 12px floating menus and modals with soft layered shadows, and color reserved for status.
tags: [light, saas, developer-tools, dashboard, monochrome, minimal, vercel, geist]
mood: [precise, minimal, technical, calm, premium]
use_cases: [developer dashboard, saas app, deployment console, settings, docs site, admin panel, marketing site]
color_scheme: light
fonts: [Geist, Geist Mono]
source:
  type: url
  ref: "https://vercel.com/geist (Geist design system: colors, typography, materials and component pages). Colors are the sRGB values Chromium computes for Geist's --ds-* tokens on vercel.com/geist in the light scheme; the hex fallbacks in Geist's CSS differ from what renders. Type scale, spacing, radius, shadow and motion values come from Geist's live CSS. Component sizes were measured with getComputedStyle on the live component pages. Visual style only: no Vercel logo or triangle mark."
  captured: 2026-12-29
---

## Intent
The Vercel dashboard look: quiet, precise and almost colorless. Pages are white or `#fafafa`, text is near-black `#171717`, and surfaces are separated by hairline 1px alpha rings rather than solid borders. The primary action is a solid near-black button; color appears only for status (blue info and focus, red errors, amber warnings, green success). Geist Sans gives tight, technical headings, and Geist Mono covers code, IDs and terminal output. Choose it for developer tools, deployment and infrastructure consoles, and minimal B2B SaaS.

## Rules
- Backgrounds: `--color-background-100` (#ffffff) for the default page and components, `--color-background-200` (#fafafa) for secondary page areas such as sidebars, docs shells and code-block chrome.
- Every color scale has ten steps with fixed roles. For the gray scale:
  - 100: component background. 200: hover background. 300: active background.
  - 400: default border. 500: hover border. 600: active border.
  - 700: high-contrast background. 800: hover high-contrast background.
  - 900: secondary text and icons. 1000: primary text and icons.

  Blue, red, amber, green, teal, purple and pink use the same step roles.
- Text: `--color-gray-1000` (#171717) for primary text, `--color-gray-900` (#4d4d4d) for secondary text, `--color-gray-700` (#8f8f8f) for placeholders and disabled text.
- Edges are drawn with box-shadow rings, not borders:
  - surfaces and controls: `--shadow-border` (`0 0 0 1px #00000014` plus `0 0 0 1px #fafafa`)
  - inputs and selects: the single `0 0 0 1px #00000014` ring (`--color-gray-alpha-400`)
  - real `border` lines only for notes, the table header rule and section dividers, in `--color-gray-400` or `--color-gray-alpha-400`
- Radius:
  - `--radius-sm` (6px): buttons, inputs, selects, menu rows, tabs focus.
  - `--radius-md` (8px): large (40px) controls.
  - `--radius-lg` (12px): menus, popovers, modals, toasts and project cards. Settings fieldsets (form sections with a footer bar) measure 6px (`--radius-sm`).
  - `--radius-xs` (4px): checkboxes and kbd.
  - `--radius-full`: badges, avatars and the toggle.
- Control heights: `--size-control-small` 32px, `--size-control-medium` 36px (default) and `--size-control-large` 40px. Buttons and inputs share these heights.
- Buttons: 14px/500 (large 16px/500), radius 6px (large 8px). Horizontal padding is 6px (small), 10px (medium) or 14px (large); measured on the button element; the label sits in an inner span with its own `0 6px` padding. Icon-only buttons are squares of 24, 32, 36 and 40px with radius 4, 6, 6 and 8px (or fully round), holding a 16px icon. Rounded (pill) buttons use `0 12px` padding. All buttons transition over `--motion-duration-control` (150ms) with `--motion-ease-control`.
  - Primary: `--color-gray-1000` background, white text; hover `--color-button-primary-hover` (#383838).
  - Secondary: `--color-background-100` background with `--shadow-border-small`, `--color-gray-1000` text; hover `--color-gray-100`.
  - Tertiary: transparent; hover `--color-gray-alpha-200`.
  - Error: `--color-red-800` background, `--color-button-error-text`; hover `--color-button-error-hover`.
  - Warning: `--color-amber-800` background, `--color-button-warning-text`; hover `--color-button-warning-hover`.
  - Disabled: `--color-gray-100` background, `--color-gray-700` text, `cursor: not-allowed`.
- Inputs: background `--color-background-100`, ring `0 0 0 1px var(--color-gray-alpha-400)`, radius 6px, padding 0 12px, 14px/20px text (large 16/24). Hover darkens the ring to `--color-gray-alpha-500` (0.21). Focus darkens it to `--color-gray-alpha-600` (0.34) and adds a soft 4px outer ring `0 0 0 4px rgba(0,0,0,0.16)` (`--shadow-input-focus`). There is no blue on input focus. Error and helper-text treatment is unverified; use `--color-red-900` text.
- Focus (keyboard): `--shadow-focus-ring` (2px white gap plus a 2px `--color-focus` ring) or `outline: 2px solid var(--color-focus)`, on `:focus-visible` only.
- Floating layers:
  - Menus and popovers: white with `--shadow-menu`, radius 12px, 6px inner padding; rows 36px tall, padding 0 8px, radius 6px, hover `--color-gray-alpha-100`.
  - Tooltips (measured): dark in light mode: `--color-gray-1000` fill, `--color-gray-100` text, 13px, padding 6px 8px, radius 8px (`--radius-md`), 10px from the trigger, no shadow. (`--shadow-tooltip` is Geist's token for light tooltip surfaces; the live default tooltip doesn't use it.)
  - Modals: 540px wide, radius 12px, `--shadow-modal-elevated`, over a `--color-gray-100` backdrop at `--opacity-overlay-backdrop` (0.8). Title is heading-20 (20/26, 600), body padding 20px, footer bar `--color-background-200` with a top rule, padding 12px, Cancel on the left and the primary action on the right.
  - Toasts: 420px wide, radius 12px, padding 16px, bottom-right. The default toast is white with `--shadow-menu`; success, warning and error toasts are solid fills (`--color-blue-700`, `--color-amber-800`, `--color-red-800`) with no ring. Stacked toasts scale 0.95 / 0.90 behind the newest, and sit 20px apart when expanded.
- Status notes: transparent background, a real 1px border in the 400 step, text and icon in the 900 step, radius 6px, padding 6px 12px (small 6px 8px). For example, a blue note is a `--color-blue-400` border with `--color-blue-900` text. Default notes use a `--color-gray-400` border with `--color-gray-900` text; secondary notes use a `--color-gray-alpha-400` border with 70% black text. Solid badges (measured): amber uses the 700 step with black text, blue the 800 step, and purple, red, pink, green and teal their 900 step, all with white text; gray is `--color-gray-900`. Subtle badges render at about the 300 step with 900-step text. Badges are 24px (medium, 12px/500), 20px (small, 11px) or 32px (large, 14px) tall.
- Typography uses only the Geist scale (`--type-heading-*`, `--type-label-*`, `--type-copy-*`, `--type-button-*`). Headings are 600 with negative tracking (`--type-heading-<n>-tracking`). Labels are single-line UI text; copy is multi-line text.
- Spacing is on a 4px grid (`--space-*`); page margin 24px; content max-width 1200px.
- Motion: controls 150ms `--motion-ease-control`; popovers 200ms and overlays 300ms with `--motion-ease-swift` (slight overshoot); overlays scale from `--motion-overlay-scale` (0.96) to 1. Disable transforms under `prefers-reduced-motion`.

## Do
- Lead with typography and whitespace; let near-black text and hairline rings do the structuring.
- Use Geist Mono for deployment IDs, commit SHAs, domains, environment variables, code and terminal output.
- Use one primary (black) button per view. Use secondary (white with ring) buttons for everything else, and tertiary for toolbar icons.
- Build dashboards from bordered cards on white: a project card has a title, a mono domain, a git branch and commit line, and a status dot.
- Show status with small colored dots and subtle badges: green ready, amber building, red error, gray queued or canceled.
- Use the kbd component for keyboard shortcuts (⌘K) in search fields and menus.

## Don't
- Don't use brand-colored primary buttons; the primary action is near-black.
- Don't use solid gray borders around cards or inputs; use the 1px alpha ring shadows.
- Don't round cards or menus beyond 12px, or controls beyond 6–8px (badges, avatars and toggles excepted).
- Don't use heavy drop shadows on resting content; shadows belong to menus, tooltips, modals and toasts.
- Don't mix in other typefaces or use positive letter-spacing on headings.
- Don't use the CSS hex fallbacks from Geist's stylesheet; use the token values here, which match what browsers render.

## Typography
Geist Sans for UI and Geist Mono for code. Both are open source and on Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

Geist type scale (size / line-height, weight, tracking):
- Headings (600):
  - Large: 72/72 −4.32px · 64/64 −3.84px · 56/56 −3.36px · 48/56 −2.88px · 40/48 −2.4px.
  - Medium: 32/40 −1.28px · 24/32 −0.96px · 20/26 −0.4px.
  - Small: 16/24 −0.32px · 14/20 −0.28px.
- Buttons (500): 16/20 · 14/20 · 12/16.
- Labels (400, single line; 500 or 600 for emphasis): 20/32 · 18/20 · 16/20 · 14/20 · 13/16 · 12/16.
- Copy (400, multi-line): 24/36 · 20/36 · 18/28 · 16/24 · 14/20 · 13/18.
- Mono uses the same sizes at 400–500, typically 13–14px for code and 12–13px for IDs.

Default UI text is label-14 (14/20). Page titles are heading-32 or heading-24, section titles heading-20 or heading-16. Table headers are label-14 at 500 in `--color-gray-900`.

## Color usage
- Neutrals do almost all the work. gray-1000 `#171717` (text, primary buttons), gray-900 `#4d4d4d` (secondary text), gray-700 `#8f8f8f` (placeholder/disabled), gray-alpha-400 `#00000014` (rings, dividers), gray-100 `#f2f2f2` (hover, subtle fills), background-200 `#fafafa` (secondary areas).
- Blue: `--color-focus` / blue-700 `#0072f5` for the focus ring and the toggle's on state; links: navigation and list links are `--color-gray-1000` / `--color-gray-900` with no underline (measured on vercel.com/geist); colored inline links use blue: Geist's `--geist-link-color` resolves to blue-700 (`#0072f5`, measured on footer and status links) in the default scope and blue-900 (`--color-link`, `#0068d6`) in the alternate scope; blue-100 to blue-400 for info notes.
- Red: red-800 `#da2f35` for destructive buttons; red-900 `#cb2a2f` for error text; red-100 and red-400 for error notes.
- Amber: amber-800 `#ff990a` for warning buttons; amber-900 `#a35200` for warning text; amber-100 for warning notes.
- Green: green-700 `#45a557` for the "Ready" status dot; green-900 `#297a3a` for success text; green-100 for success notes.
- Teal, purple and pink are accents, for badges and avatar gradients only.
- Selection highlight: `--color-gray-1000` background with `--color-gray-100` text.
- Contrast: gray-1000 on white ≈ 17.9:1; gray-900 ≈ 8.4:1; gray-700 ≈ 3.2:1 (placeholder and disabled only).

## Layout & spacing
- 4px base: `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-6` 24 (gap), `-8` 32, `-9` 36, `-10` 40, `-16` 64, `-24` 96 and beyond.
- Page: max-width 1200px with 24px margins. Dashboard sections stack 24–32px apart; cards in grids are 16–24px apart.
- Dashboard header (layout pattern from Vercel's dashboard; sizes not measured, because the dashboard needs a login): 64px top row (scope switcher with avatar and project name separated by slashes, actions on the right), then a 50px tab row (measured on Geist Tabs: padding 14px 2px, tabs 24px apart) with a 2px `--color-gray-1000` underline indicator for the active tab, sitting on a 1px `--color-gray-alpha-400` bottom line.
- Tables: 36px header row in label-14/500 `--color-gray-900`, cell padding 0 8px, with a 1px `--color-gray-400` (#ebebeb) bottom border. Body rows are 40px with padding 10px 8px, 14px text and no dividers between rows.
- Forms: 8px between label (label-13 or label-14, `--color-gray-900`) and control; fields stack 16–24px apart.

## Motion
From Geist's CSS and measurements on vercel.com/geist:
- Controls (buttons, inputs, links): `transition: <property> 150ms cubic-bezier(0.4, 0, 0.2, 1)` (`--motion-duration-control`, `--motion-ease-control`) for color, background and box-shadow.
- Popovers and menus: 200ms `--motion-ease-swift` (cubic-bezier(0.175, 0.885, 0.32, 1.1)), fading in and scaling from 0.96.
- Modals and overlays: 300ms `--motion-ease-swift`, scaling 0.96 → 1 with opacity; the backdrop fades to 0.8 opacity.
- Toasts slide up from the bottom-right and stack; they auto-dismiss.
- Skeletons shimmer with a horizontal gradient sweep (unverified timing). The spinner (measured): 10 pill bars (4×1.5px at 16px size, fully rounded) placed every 36° at 5.84px from the center, in `currentColor` (default `--color-gray-700`). Each runs `spinner-opacity` (opacity 1 → 0.15) over 1s linear infinite, with delays stepping 0.1s from -0.9s to 0s. The bars don't rotate; the fade travels around the ring.
- Respect `prefers-reduced-motion`: drop scale and slide and keep short opacity fades.

Measured in this capture: 150ms control timing, ease-swift curve, 0.96 overlay scale and the 200/300ms durations (Geist tokens `--ds-motion-*`). The toast slide, skeleton shimmer and spinner animation are described from Geist's live components, not from tokens.

## Components
- button: primary, secondary, tertiary, error, warning; small, medium and large; with prefix and suffix icons, icon-only, loading, disabled, hover and focus.
- input: default, with prefix and suffix, search with kbd hint, small/medium/large, hover, focus, error, disabled, with label and helper text.
- select: native-styled select in three sizes, with label, disabled.
- checkbox: unchecked, checked, indeterminate, disabled, with labels in a group.
- radio: radio group, checked, disabled.
- toggle: on/off pill switch, small and large, disabled.
- segmented: Geist Switch-style segmented control, sizes, disabled, with icons.
- badge: gray, blue, red, amber, green, teal, purple, pink in solid and subtle; small, medium and large; with icon.
- avatar: sizes, image placeholder, initials, avatar group, git avatar with status.
- tabs: underline tabs with active indicator, disabled, in a page header.
- table: header and rows, striped and interactive rows, status dots, mono cells, actions.
- modal: confirmation modal with title, description and actions, over the backdrop.
- toast: default, success, error and warning toasts with actions, stacked bottom-right.
- dropdown: menu with items, icons, shortcuts, separators, destructive item.
- tooltip: tooltip positions with kbd shortcut.
- alert: notes in default, secondary, success, error and warning; small/medium; with action.
- progress: progress bars with value, colored variants, capacity bar.
- loading: spinner sizes, skeleton blocks and lines, loading dots.
- kbd: keyboard input keys, combinations and inline usage.
- card: project card (domain, git branch, commit, status), stat card and settings card.
- nav: dashboard header with scope switcher, breadcrumb slashes, avatar, tab row.
- hero: projects dashboard page with search, project cards grid and recent activity.

