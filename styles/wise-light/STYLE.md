---
name: Wise Light
slug: wise-light
description: Friendly fintech UI in Wise's personal light theme, with a white canvas, bright-green pill buttons with forest-green text, heavy uppercase display type, generous 16–32px radii, and soft decelerating slide motion.
tags: [light, fintech, money, friendly, bold, green, rounded]
mood: [optimistic, clear, confident, approachable]
use_cases: [fintech app, money transfer, banking dashboard, payments checkout, pricing calculator, marketing landing page]
color_scheme: light
fonts: [Inter, Wise Sans]
source:
  type: url
  ref: "https://wise.com (Wise design system: @transferwise/neptune-tokens personal theme and @transferwise/components CSS). Visual style only, no logos, flags artwork or brand marks."
  captured: 2026-12-28
---

## Intent
Clear, upbeat money UI. A white screen carries forest-green text and links, and every primary action is a bright-green pill. Hierarchy comes from very heavy, tight display type and large rounded surfaces in a pale green-tinted neutral fill, not from borders or shadows. Choose it for fintech, payments, transfers, calculators and consumer finance landing pages.

## Rules
- Screen background is `--color-background-screen` (#ffffff). Grouped surfaces (cards, list groups, segmented areas) use `--color-background-neutral` (forest green at 8% alpha), never gray.
- Primary button: bg `--color-interactive-accent` (#9fe870), text `--color-interactive-control` (#163300), weight 600, radius `--radius-full`. Hover `--color-interactive-accent-hover`, active `--color-interactive-accent-active`. Exactly one primary button per view.
- Secondary button: bg `--color-interactive-neutral` (#e2f6d5), text `--color-interactive-primary`. Tertiary: transparent, text `--color-content-link`, underlined. Negative: bg `--color-negative`, text `--color-contrast`.
- Button sizes: large 48px (`--control-large`, padding 12px 16px, 16px text), medium 40px (padding 8px 12px, 14px text), small 32px (padding 5px 12px, 14px text). Label gap `--size-4`. Buttons never use borders or shadows.
- Text: primary `--color-content-primary` (#0e0f0c), secondary `--color-content-secondary`, hints `--color-content-tertiary`. Links are `--color-content-link`, always underlined, 600 weight in body.
- Display headings use `--font-display` at weight 800, line-height 0.85, UPPERCASE, and `--color-content-primary` or `--color-interactive-primary` (forest green). Display type is never below 40px.
- Titles and body use `--font-regular` (Inter) with the negative letter-spacing tokens (`--letter-spacing-*`). Body is 16px (`--font-size-body-large`) for content and 14px (`--font-size-body`) for dense UI.
- Radii: inputs, selects, options and small tiles `--radius-small` (10px); popovers, snackbars, chips, list items `--radius-medium` (16px); cards and panels `--radius-large` (24px); modals `--radius-xlarge` (32px); buttons, avatars, switches, badges and search bars `--radius-full`. No square corners on interactive elements.
- Inputs: 48px tall, bg `--color-background-screen`, no CSS border; draw the ring with `box-shadow: inset 0 0 0 var(--ring-input-rest) var(--color-interactive-secondary)`. Hover ring uses `--color-interactive-secondary-hover`. Focus ring is `inset 0 0 0 var(--ring-width) var(--color-interactive-primary)`. Error ring uses `--color-negative` and a 14px message in `--color-negative`.
- Focus-visible on buttons, links, switches and cards: `outline: var(--ring-width) solid var(--color-content-primary); outline-offset: var(--ring-offset)`.
- Borders are rare: only `--color-border-neutral` 1px hairlines between list rows and around tables. Cards have no border.
- Shadows only on floating layers: `--shadow-overlay` for popovers, dropdowns and the snackbar. Cards and buttons are flat.
- Sentiment colors appear only as pairs: `--color-*-secondary` fill with `--color-positive` / `--color-negative` / `--color-warning-content` text and icon.
- Bright brand accents (`--color-bright-yellow`, `--color-bright-orange`, `--color-bright-blue`, `--color-bright-pink`) appear only in illustrations, avatar fills and marketing tiles, never on controls.
- All motion uses `--motion-*` tokens. Nothing bounces or overshoots, and buttons never scale.
- Every animation except the coin loader's reduced-motion fallback is disabled or reduced under `@media (prefers-reduced-motion: reduce)`.

## Do
- Lead marketing sections with a huge uppercase display headline in forest green over white or bright-green, followed by a 16–18px Inter paragraph.
- Present money amounts large: 30–52px semibold, with tabular numerals and the currency code in `--color-content-secondary` beside them.
- Put currency and country identity in circular 24–48px avatars.
- Group settings and transactions in list rows with 16px padding, a 40–48px circular leading avatar, a title and subtitle on the left, and the amount on the right.
- Keep spacing on the size scale (`--size-*`), with screen gutters of `--space-content-horizontal`.

## Don't
- Don't put white text on bright green; text on `--color-interactive-accent` is always `--color-interactive-control`.
- Don't use gray (#f5f5f5-style) panels; neutral fills are the forest-green tint.
- Don't use drop shadows on cards, or borders on buttons.
- Don't use display weight (800) for body or UI labels, or lowercase display headlines.
- Don't use blue links; links are forest green and underlined.

## Typography
Wise Sans is proprietary. Load it if licensed; otherwise the stack falls back to Inter, which should be loaded at 400/500/600/800:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800;900&display=swap" rel="stylesheet">
```
Scale (size / line-height / weight / letter-spacing):
- Display large 64px / 0.85 / 800, display medium 52px / 0.85 / 800, display small 40px / 0.85 / 800. All uppercase, `--font-display`. With the Inter fallback, use 900 weight and line-height 0.9 so stacked lines don't collide.
- Display number 100px / 0.85 / 800 for hero amounts.
- Title screen 30px / 1.15 / 600 / -0.021em; title section 26px / 1.22 / 600 / -0.02em; title subsection 22px / 1.25 / 600 / -0.018em; title body 18px / 1.35 / 600 / -0.014em; title group 14px / 1.4 / 500 / -0.018em.
- Body large 16px / 1.5 / 400 (bold 600) / -0.011em; body 14px / 1.55 / 400 / -0.006em; nav and caption 12px / 1.5.
- Numbers in amounts use `font-variant-numeric: tabular-nums`.

## Color usage
- About 85% of the screen is white `--color-background-screen`, 10% `--color-background-neutral` surfaces, and the rest bright-green actions and forest-green type.
- Forest green `--color-interactive-primary` is the brand "ink": links, focus rings, selected tab underline, checked checkbox and radio, and secondary button text.
- Bright green `--color-interactive-accent` is reserved for primary buttons, the checked switch track, progress fill, the loader coin and marketing hero bands.
- `--color-interactive-neutral` (#e2f6d5) is for secondary buttons and positive-status pills. Filter chips rest with a 1px `--color-interactive-secondary` outline; a selected chip is `--color-interactive-primary` (forest green) with `--color-interactive-contrast` (bright green) text.
- Text contrast: `--color-content-primary` and `--color-content-secondary` pass AA on white and on `--color-background-neutral`. `--color-content-tertiary` is for hints only (4.6:1 on white).
- Negative red `--color-negative` is used only for errors, destructive buttons and outgoing-amount warnings. Positive green `--color-positive` is used for received or success states.

## Layout & spacing
- Base unit 4px with the Wise size scale (`--size-4` … `--size-128`). Common gaps: 8, 16, 24, 32px.
- App content column max 600px for flows (send money, forms); dashboards up to 1200px with a 280px left nav.
- Screen gutters: `--space-content-horizontal` (16px) on mobile, 24px+ on desktop. Section rhythm `--space-medium` (32px) to `--space-x-large` (56px).
- List rows: min-height 72px, padding 16px, 16px gap between avatar and text.
- Cards: `--radius-large`, padding 24px, `--color-background-neutral` fill.
- Modals: max-width 600px, `--radius-xlarge`, padding 24px; a full-width bottom sheet on mobile.

## Motion
Wise motion is soft and decelerating: elements glide into place with a long ease-out tail. Values come from @transferwise/components CSS:
- **Buttons, chips, links:** `transition: color, background-color var(--motion-duration-fast) var(--motion-ease-in-out)` (150ms ease-in-out). No transform, scale or shadow change.
- **Switch:** 50px wide by 28px tall track, `--radius-full`, padding 2px. The thumb is a 24px white circle that slides `translateX(0)` → `translateX(20px)` with `transition: transform var(--motion-duration-slide) var(--motion-ease-slide)` (350ms cubic-bezier(0, 0.94, 0.62, 1)). The track is `--color-interactive-secondary` when off and `--color-interactive-accent` when on; its background changes over 150ms. A forest-green check icon fades into the thumb when on. Disabled: `filter: grayscale(1); opacity: 0.45`.
- **Tabs:** a 2px `--color-interactive-primary` underline slides between tabs with `transform` (translateX and scaleX) over 350ms `--motion-ease-slide`. Tab text color changes over 150ms ease-in-out.
- **Dimmer/backdrop:** opacity 0 → 1 over 350ms `--motion-ease-slide`.
- **Modal:** enters from `transform: translateY(-25%); opacity: 0` to `translate(0); opacity: 1` over 300ms (`--motion-duration-modal`) ease-out. On mobile the bottom sheet slides from `translateY(100%)` over 300ms ease-out. Exit reverses both at the same duration.
- **Snackbar:** bottom-center, max-width 480px. Enter: `opacity` 0 → 1 over 150ms linear, and `transform: translateY(80px) scale(0.5)` → `translateY(0) scale(1)` over 300ms `--motion-ease-snackbar-enter` (cubic-bezier(0, 0, 0, 1)). Exit: opacity 50ms linear with a 50ms delay, plus `transform` back to `translateY(80px) scale(0.5)` over 150ms `--motion-ease-snackbar-exit` (cubic-bezier(1, 0, 1, 1)). Reduced motion: opacity only.
- **Inputs:** `transition: color, opacity, box-shadow 300ms ease-in-out` so the focus ring thickens smoothly.
- **Checkbox and radio:** border, background and tick over 150ms ease-in-out.
- **Progress bar:** `transition: width var(--motion-duration-progress) ease` with `transition-delay: var(--motion-duration-progress-delay)`.
- **Loader (coin flip):** a bright-green coin flips edge-on between currency faces. `@keyframes spin` runs 3.2s (`--motion-duration-coin`) infinite. Each quarter goes from full width to 0.1rem (edge) with ease-in, swaps the face at the midpoint with `steps(1, end)`, then widens again with ease-out. A box-shadow fakes coin thickness. Under reduced motion the faces swap in place with `steps(1, end)` and nothing flips.
- **Process indicator:** a circular arc rotates over 1.4s linear infinite (`--motion-duration-chase`). On success it morphs into a tick drawn over 0.3s.
- **Skeleton:** a neutral-tint block with a subtle opacity pulse (1 → 0.5 → 1) over 1.4s ease-in-out infinite. This pulse is inferred, not taken from Wise source.
- **Close buttons:** a circular hover bg `--color-background-neutral` over 100ms ease.
- **Expressive money input:** the amount `font-size` shrinks as digits are added, over 400ms `--motion-ease-expressive`.
- **Tooltip:** appears instantly and hides after a 0.15s delay, with no fade. The default tooltip is dark (`--color-content-primary` bg, white text); the elevated variant (white, `--shadow-overlay`, 16px padding) matches Wise's own Tooltip component.
- **Dropdown and popover panels:** enter with opacity 0 → 1 and `translateY(-10px) scale(0.95)` → none over 200ms `cubic-bezier(0.6, 0.2, 0.1, 1)` (Wise `.dropdown-menu`). Exit reverses, with `visibility` delayed 200ms. Popovers are 276px wide with 24px padding.

## Components
- button: primary, secondary, tertiary, negative, sizes (sm/md/lg), icon, avatar-leading, loading, disabled.
- input: text input with label, hint, prefix icon, search pill, error, disabled.
- textarea: textarea with label, character count, error and disabled.
- select: select trigger, currency selector with flag avatar, option list.
- checkbox: checkboxes with description, indeterminate, disabled, error.
- radio: radio group, radio option rows with avatar and description.
- toggle: Switch (on, off, disabled) with sliding thumb, and a segmented control.
- card: neutral card, promo card, balance card, list group card.
- nav: top marketing nav with Log in and green Sign up, and app sidebar nav.
- tabs: tabs with sliding underline and panels.
- modal: modal dialog with slide-down entrance and dimmer, and a bottom sheet.
- toast: snackbar with scale-up entrance, action and dismiss.
- badge: status pills (positive, negative, warning, neutral), chips, count badge.
- avatar: initials, icon and flag avatars, sizes, badge overlay, avatar group.
- tooltip: dark tooltip, elevated white tooltip, and popover with title.
- dropdown: action menu popover with icons and dividers.
- table: transaction list rows and a fee breakdown table.
- loading: coin-flip loader, process indicator, skeleton rows.
- progress: progress bar with delayed width transition and a stepper.
- money-input: send-money calculator with two currency amounts, fee lines and rate.
- alert: inline alerts for positive, negative, warning and neutral, with action.
- hero: uppercase display marketing hero with calculator teaser.
- footer: multi-column footer with legal line.
