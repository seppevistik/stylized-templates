---
name: Shopify Polaris Light
slug: shopify-polaris-light
description: Tactile commerce-admin UI in Shopify Polaris's light theme, with a light-gray canvas, white bevelled cards, near-black primary buttons with inset highlights, compact 13px Inter at weights 450/550/650, 8–12px radii, and snappy ease-out motion.
tags: [light, commerce, admin, dashboard, tactile, neutral, dense]
mood: [professional, crisp, calm, tactile]
use_cases: [ecommerce admin, merchant dashboard, back office, saas settings, order management, internal tools]
color_scheme: light
fonts: [Inter, ui-monospace]
source:
  type: url
  ref: "https://polaris.shopify.com (Polaris design system: @shopify/polaris-tokens 9.4.2 and @shopify/polaris 13.9.5 component CSS). Visual style only, no Shopify logo or brand marks."
  captured: 2026-12-28
---

## Intent
A merchant back office that feels physical. White cards sit on a #f1f1f1 canvas, and their inset "bevel" highlight makes each surface look slightly raised. Buttons look like pressable keys, with a light top edge, a dark bottom edge and an inset shadow when pressed. Color stays neutral (near-black, grays) and only appears for status and links. Choose it for admin panels, dashboards, order and product management, and dense SaaS settings.

## Rules
- App canvas is `--color-bg` (#f1f1f1). Content lives in cards: `--color-surface` (#ffffff), `--radius-300` (12px), `box-shadow: var(--shadow-bevel), var(--shadow-200)`, padding `--space-400` (16px). Cards have no CSS border.
- Base UI text is 13px (`--font-size-325`) / 20px (`--line-height-500`) at weight 450 (`--font-weight-regular`) in `--font-sans`. Use only weights 450, 550, 650 and 700; never 400 or 600.
- Headings use 650 or 700 with negative tracking: heading-2xl 30/40/700 `--letter-spacing-densest`; heading-xl 24/32/700 `--letter-spacing-denser`; heading-lg 20/24/650 `--letter-spacing-dense`; heading-md 14/20/650; heading-sm 13/20/650; heading-xs 12/16/650.
- Primary button: bg `--gradient-button` over `--color-fill-brand` (#303030), text `--color-text-on-fill`, weight 550, radius `--radius-200`, shadow `--shadow-button-primary`. Hover: bg `--color-fill-brand-hover`, shadow `--shadow-button-primary-hover`. Pressed: shadow `--shadow-button-primary-inset`.
- Secondary (default) button: bg `--color-fill` (#ffffff), text `--color-text`, shadow `--shadow-button`. Hover: bg `--color-fill-hover`, shadow `--shadow-button-hover`. Pressed: bg `--color-fill-active`, shadow `--shadow-button-inset`.
- Tertiary/plain: transparent; hover `--color-fill-transparent-hover`. Critical: `--color-fill-critical` with `--shadow-button-primary-critical`.
- Buttons are 28px tall (`--height-control-slim`), with padding 6px 12px (`--space-150` `--space-300`), a 13px label and a 2px icon gap. Large is 32px, micro 24px. Buttons never have a CSS border.
- Inputs and selects: min-height 32px (`--height-control`), radius `--radius-200`, bg `--color-input-bg`, border `--border-width-0165` solid `--color-input-border` (#8a8a8a). Hover: border `--color-input-border-hover`, bg `--color-input-bg-hover`. Focus: border `--color-input-border-active` plus `outline: 2px solid var(--color-border-focus); outline-offset: 1px`.
- Focus-visible everywhere is a 2px `--color-border-focus` (#005bd3) ring with a 1px gap (`outline-offset: 1px`).
- Radii: `--radius-100` (4px) for checkboxes, skeleton bars and progress bars; `--radius-200` (8px) for buttons, inputs, badges, tabs, nav items and toasts; `--radius-300` (12px) for cards, popovers and the nav panel; `--radius-400` (16px) for modals; `--radius-full` for avatars, radios and the switch.
- Status always uses a token triplet: surface (`--color-surface-{tone}`), border (`--color-border-{tone}`) and text (`--color-text-{tone}`), or for badges a fill (`--color-fill-{tone}-secondary`) with `--color-text-{tone}`. Tones are info, success, caution, warning and critical.
- Links: `--color-text-link` (#005bd3), underlined on hover, hover color `--color-text-link-hover`.
- Icons: 20px viewBox glyphs, `--color-icon` (#4a4a4a); secondary `--color-icon-secondary`.
- Elevation: cards use `--shadow-bevel` + `--shadow-200`; popovers and menus use `--shadow-bevel` + `--shadow-300`; tooltips and toasts `--shadow-400`/`--shadow-500`; modals `--shadow-600`. Nothing else casts a shadow.
- The admin top bar is `--color-topbar-bg` (#1a1a1a), 56px (`--height-topbar`), with a search field on `--color-fill-inverse`. The sidebar nav is `--color-nav-bg` (#ebebeb).
- All motion uses `--motion-*` tokens. The default enter curve is `--motion-ease-out` (cubic-bezier(0.19, 0.91, 0.38, 1)). Honor `prefers-reduced-motion: reduce` by removing transforms and keeping opacity changes only.
- Spacing is the Polaris scale `--space-*` only. Gradients appear only as `--gradient-button` on primary buttons.

## Do
- Stack cards with 16px gaps on the gray canvas; use a 2/3 + 1/3 page layout (main column + sidebar of summary cards).
- Put a page header above cards: back arrow button, heading-lg title, badges inline, and secondary + primary actions right-aligned.
- Use badges for order and fulfilment status (e.g. "Paid" success, "Unfulfilled" caution with a progress pip).
- Use `--color-text-secondary` for metadata and help text below fields.
- Keep tables dense: 13px text, 8–12px cell padding, `--color-surface-secondary` header row.

## Don't
- Don't use pure white for the page background; the canvas is always `--color-bg`.
- Don't add colored primary buttons (blue/green); primary is near-black. Green is for success only.
- Don't use 1px CSS borders on cards; use the bevel shadow.
- Don't animate buttons with transforms or color fades; Polaris buttons swap state instantly and only the shadow changes.
- Don't use font weights 400/600/800 or uppercase labels.

## Typography
Inter variable is the Polaris font; the 450/550/650 weights need the variable axis:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap" rel="stylesheet">
```
Text variants (size / line-height / weight / tracking):
- heading-3xl 36/48/700 -0.54px · heading-2xl 30/40/700 -0.54px · heading-xl 24/32/700 -0.3px · heading-lg 20/24/650 -0.2px · heading-md 14/20/650 · heading-sm 13/20/650 · heading-xs 12/16/650.
- body-lg 14/20/450 · body-md 13/20/450 (default) · body-sm 12/16/450 · body-xs 11/12/450.
- Emphasis inside body uses 550 (medium) or 650 (semibold). Monetary values use `font-variant-numeric: tabular-nums`.
- Code and IDs use `--font-mono` 12–13px on `--color-surface-secondary`, `--radius-100`.

## Color usage
- Neutrals dominate: `--color-bg` canvas, `--color-surface` cards, `--color-text` (#303030) and `--color-text-secondary` (#616161).
- Near-black `--color-fill-brand` is the only primary action color and also the selected state for checkboxes, radios, the switch and progress.
- Blue `--color-text-link` / `--color-border-focus` / `--color-fill-emphasis` marks links, focus rings and emphasis.
- Status tones (info blue, success green, caution yellow, warning orange, critical red) only appear in badges, banners, inline errors and toasts.
- Avatar fills use the seven `--color-avatar-*` hues with their paired text colors, picked deterministically from the name.
- `--color-text` on `--color-bg` and on `--color-surface` exceeds 10:1; `--color-text-secondary` is about 6:1 on white.

## Layout & spacing
- Polaris spacing scale: 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px (`--space-025` … `--space-2000`).
- The admin frame has a 56px dark top bar and a 240px sidebar nav on `--color-nav-bg`, with content in a centered page of max 998px (narrow) or 1200px (full).
- Pages have 24px top padding and 16–20px side padding. Cards are separated by 16px and grouped in a 2/3 + 1/3 grid at ≥1040px wide.
- Card internals: 16px padding, 8–12px between rows, a 1px `--color-border-secondary` divider between sections.
- Form fields stack with 16px gaps; labels are 13px/450 with 4px to the field; help text is 13px `--color-text-secondary` with 4px above.

## Motion
Polaris motion is fast and snappy: short durations with a sharp ease-out (`cubic-bezier(0.19, 0.91, 0.38, 1)`). Values come from @shopify/polaris 13.9.5 CSS:
- **Buttons:** no transition. Background and shadow swap instantly between rest, hover and pressed; pressed applies the inset shadow, which reads as a key press.
- **Checkbox:** the ring goes from `inset 0 0 0 0.66px` input-border to fully filled with `inset 0 0 0 2rem var(--color-fill-brand)`. Its border-color, border-width and box-shadow transition over `--motion-duration-100` `--motion-ease-out`. The check icon animates `opacity` and `transform: scale(0)` → `scale(1)` over `--motion-duration-150` `--motion-ease-out`, and its path draws with `@keyframes Polaris-Checkbox--pathAnimation { from { stroke-dashoffset: 2 } to { stroke-dashoffset: 0 } }` (path `stroke-dasharray: 2`, normalised `pathLength="2"`).
- **Radio:** border-color over 100ms ease-out. The inner dot goes from `translate(-50%, -50%) scale(0.1)` to `scale(1)`, with opacity, over 150ms ease-out.
- **Switch** (Polaris has none, so this is designed in its idiom): track bg and knob `transform: translateX(...)` over `--motion-duration-150` `--motion-ease-out`.
- **Spinner:** `@keyframes p-motion-keyframes-spin { to { transform: rotate(1turn) } }` over `--motion-duration-500` linear infinite. Sizes are 20px and 44px.
- **Popover / menu:** opens with `opacity` 0 → 1 and `transform: translateY(-4px)` → `translateY(0)` over `--motion-duration-100` `--motion-ease`. Closes with opacity over 100ms ease.
- **Tooltip:** uses `p-motion-keyframes-appear-below` (from `translateY(-4px); opacity: 0` to none). It runs over `--motion-duration-50` `--motion-ease-out` with a `--motion-duration-100` delay, fill both, and uses `appear-above` when the tooltip is placed above.
- **Modal:** the backdrop (`--color-backdrop`) fades in over `--motion-duration-200` (`p-motion-keyframes-fade-in`, forwards). The dialog goes from `transform: translateY(200px); opacity: 0` to `translateY(0); opacity: 1`, with transform and opacity over `--motion-duration-200` `--motion-ease`.
- **Toast:** bottom-center, dark (`--color-fill-inverse`, `--color-text-on-fill`). Enter: from `translateY(150px) scale(0.9); opacity: 0` to `translateY(0) scale(1); opacity: 1` over `--motion-duration-400` `--motion-ease-out`. Exit: back to the out state over `--motion-duration-200` `--motion-ease-in`. Auto-dismiss after `--motion-duration-toast` (5000ms).
- **Progress bar:** the indicator is `transform-origin: 0 50%; transform: scaleX(var(--percent))` with `transition: transform var(--motion-duration-500) var(--motion-ease)`. Heights are 8 / 16 / 32px, on a `--color-fill-tertiary` track.
- **Indicator / unread dot:** `p-motion-keyframes-pulse` (from and 75%: `scale(0.85)` at opacity 1; to: `scale(2.5)` at opacity 0) on a ring behind the dot, `--motion-duration-toast` (5000ms) `ease` infinite. Bounce (`p-motion-keyframes-bounce`, same 5000ms ease infinite) is used for attention nudges.
- **Skeletons** are static `--color-fill-tertiary` blocks with no shimmer, as in Polaris 13.
- **Collapsible / disclosure:** `max-height` over `--motion-duration-100` `--motion-ease-out`; chevrons rotate 180° instantly.
- **Text field clear button:** visibility and opacity over 100ms ease-out.

## Components
- button: primary, secondary, tertiary, plain, critical, sizes (micro/slim/medium/large), icon-only, disclosure, button group, segmented, loading, disabled.
- input: text field with label, help text, prefix and suffix, clear button, error, disabled, search field.
- textarea: multiline text field with character count and error.
- select: native select, sizes, inline label, error, disabled.
- checkbox: checkbox with fill animation, indeterminate, help text, disabled, error, choice list.
- radio: radio buttons with scale-in dot, choice list with descriptions.
- toggle: switch in the Polaris idiom (on, off, disabled) and a segmented button group.
- card: card with header, sections and footer actions, summary card, media card, empty state.
- nav: admin top bar with search and sidebar navigation with sections and badges.
- tabs: tabs with counts and a scroll-overflow disclosure.
- modal: modal with header, sections and footer, destructive confirm, slide-up entrance.
- toast: default, error and action toasts with scale-up entrance and auto-dismiss.
- badge: tone badges (info, success, caution, warning, critical, new), progress pips, sizes, and indicator dot with pulse.
- avatar: initials avatars in the 7 color slots, image placeholder, sizes, customer row.
- tooltip: tooltip with appear-below and appear-above animation, keyboard shortcut tooltip.
- dropdown: ActionList popover with sections, icons, help text, destructive item.
- table: IndexTable with selection, status badges, sortable headers and pagination.
- loading: spinner sizes, skeleton page, skeleton body text and thumbnails, loading button.
- progress: progress bar sizes and tones with the scaleX transition.
- banner: info, success, warning, critical banners with actions, and inline errors.
- page-header: page title bar with back button, badges, secondary and primary actions.
- footer: footer help callout, page actions bar and contextual save bar.
- form-layout: add-product form composed of cards, field groups and page actions.
