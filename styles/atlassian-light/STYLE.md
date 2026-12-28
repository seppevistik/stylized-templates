---
name: Atlassian Light
slug: atlassian-light
description: Calm, structured productivity UI in the Atlassian Design System light theme (Jira, Confluence), with white surfaces, translucent neutral fills, a single blue brand action color, 4–8px radii, uppercase lozenges and purposeful practical-ease motion.
tags: [light, productivity, project-management, enterprise, collaboration, blue]
mood: [organized, dependable, focused, friendly]
use_cases: [project management, issue tracker, kanban board, wiki and docs, team collaboration, enterprise saas]
color_scheme: light
fonts: [Atlassian Sans, Inter, Atlassian Mono]
source:
  type: url
  ref: "https://atlassian.design (Atlassian Design System: @atlaskit/tokens 20.17.0 atlassian-light, shape, spacing, typography, motion themes; @atlaskit/button, toggle, spinner, skeleton, lozenge compiled CSS). Visual style only, no Atlassian logos or product marks."
  captured: 2026-12-28
---

## Intent
An organized, low-noise workspace for planning and tracking work. White surfaces carry dark slate text. Neutrals are translucent overlays, so they tint whatever is beneath them. Blue (#1868DB) is the one brand color, used for primary actions, links and selection. Status is shown with small uppercase lozenges. Motion is quick and purposeful: elements fade and slide 8px in with a soft decelerating ease and leave faster with an accelerating ease. Choose it for issue trackers, boards, wikis and enterprise collaboration tools.

## Rules
- Page and card background is `--color-surface` (#ffffff). Sunken regions (board columns, side panels, code) use `--color-surface-sunken` (#f8f8f8); faint containers use `--color-surface-container`. Overlays use `--color-surface-overlay` with `--shadow-overlay`.
- Text: `--color-text` (#292a2e) for primary content, `--color-text-subtle` for secondary, `--color-text-subtlest` for metadata and placeholders. Never pure black.
- Neutral fills are translucent: default button and chip bg `--color-bg-neutral`, hover `--color-bg-neutral-hovered`, pressed `--color-bg-neutral-pressed`. Subtle (borderless) buttons are transparent, with hover `--color-bg-neutral-subtle-hovered`.
- Primary button: bg `--color-bg-brand-bold` (#1868db), text `--color-text-inverse`, hover `--color-bg-brand-bold-hovered`, pressed `--color-bg-brand-bold-pressed`. One primary per region. Danger and warning appearances use `--color-bg-danger-bold` and `--color-bg-warning-bold` (dark text `--color-text-warning-inverse` on warning).
- Buttons: 32px tall (`--size-control`), compact 24px; padding 6px 12px; 14px weight 500; radius `--radius-small` (4px); no border; no shadow. Icon-only buttons are square.
- Inputs, selects and textareas: 32px min-height (40px for large text fields), bg `--color-bg-input`, 1px `--color-border-input` border, radius `--radius-small`. Hover bg `--color-bg-input-hovered`. Focus: border `--color-border-focused` plus `box-shadow: inset 0 0 0 1px var(--color-border-focused)` (2px total). Invalid: border `--color-border-danger`.
- Focus ring for buttons, links, cards and tabs: `outline: 2px solid var(--color-border-focused); outline-offset: 2px` on `:focus-visible`.
- Radii: `--radius-xsmall` (2px) for checkboxes and badges; `--radius-small` (4px) for buttons, inputs, lozenges, tags and issue cards; `--radius-medium` (6px) for dropdown items and popups; `--radius-large` (8px) for cards, flags, side-nav items and board columns; `--radius-xlarge` (12px) for modals; `--radius-full` for avatars, toggles and count badges.
- Lozenges: 20px tall, padding 0 4px, `--font-size-lozenge` (11px) / 16px, weight `--font-weight-bold` (653), UPPERCASE, radius `--radius-small`. Subtle tone = `--color-bg-{tone}` + `--color-text-{tone}`; bold tone = `--color-bg-{tone}-bold` + `--color-text-inverse`. Tones: default (neutral), success, removed (danger), inprogress (information), new (discovery), moved (warning).
- Headings use `--font-weight-bold` (653) only; body uses 400; button, tab and label text uses 500. No other weights.
- Elevation has exactly three levels: `--shadow-raised` (cards, issue cards), `--shadow-overlay` (dropdowns, popups, modals, flags, tooltips) and `--shadow-overflow` (scroll edges). Flat surfaces have no shadow.
- Borders are 1px `--color-border` (translucent). Selected states use a 2px `--color-border-selected` indicator (tabs underline, side-nav left bar) and `--color-bg-selected` fill with `--color-text-selected`.
- Toggle: track 32×16 (regular) or 40×20 (large) with a 2px border, `--radius-full`. Off is `--color-bg-neutral-bold`, on is `--color-bg-success-bold`. The white knob is 12px (16px large) and moves by `translateX(16px)` (20px large).
- Every transition uses the `--motion-*` tokens: entering things use `--motion-easing-out-practical` or `--motion-easing-out-bold`; exiting things use `--motion-easing-in-practical` and are shorter than their enter. Under `prefers-reduced-motion: reduce`, drop slides and scales and keep only opacity, with spinners still rotating.
- Spacing is only `--space-*` (8px grid with 2/4/6px half steps).

## Do
- Lay out boards as horizontal columns (272px wide, `--color-surface-sunken`, radius 8px, 8px gap) holding white issue cards with `--shadow-raised`.
- Show an issue key in `--color-text-subtle` 12px with a 16px issue-type icon (story green, bug red, task blue), followed by the summary.
- Put avatars (24px) and lozenges at the bottom of cards; put assignee stacks in headers.
- Use breadcrumbs above page titles: 14px `--color-text-subtle` links separated by "/".
- Use section messages (inline panels) rather than modals for non-blocking information.

## Don't
- Don't use more than one bold brand button per area; secondary actions use the neutral default button.
- Don't use opaque grays for hover states; always the translucent `--color-bg-neutral-*` tokens.
- Don't round buttons into pills or use radii above 12px.
- Don't animate with bounce or overshoot. The only exception is the avatar hover, which uses `--motion-easing-spring`.
- Don't write lozenge text in sentence case or use lozenges as buttons.

## Typography
Atlassian Sans and Atlassian Mono are Atlassian's proprietary fonts. Load them if licensed; otherwise the stack uses Inter (closest metrics) and system fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;653;700&display=swap" rel="stylesheet">
```
Scale (size / line-height / weight):
- Heading xxlarge 32/36/653, xlarge 28/32/653, large 24/28/653, medium 20/24/653, small 16/20/653, xsmall 14/20/653, xxsmall 12/16/653.
- Body large 16/24/400 (long-form docs), body 14/20/400 (default UI), body small 12/16/400 (metadata).
- Metric large 28/32/653, medium 24/28/653, small 16/20/653 for dashboard numbers.
- Code: `--font-code` at 0.875em, `--color-surface-sunken` bg, `--radius-small`.
- Lozenges: 11/16/653 uppercase.

## Color usage
- ~90% white `--color-surface`; `--color-surface-sunken` for columns and sidebars; text in slate `--color-text` / `--color-text-subtle`.
- Blue `--color-bg-brand-bold` is used for primary buttons, `--color-link` for links, `--color-border-focused` for focus, and `--color-bg-selected` / `--color-text-selected` for selected items.
- Semantic pairs: success (green), danger (red), warning (yellow/orange), information (blue), discovery (purple). They are used in lozenges, section messages, flags and icons.
- The toggle's "on" state is success green, not blue.
- `--color-blanket` (#050c1f75) dims the page behind modals.
- Contrast: `--color-text` on white is ~14:1, `--color-text-subtle` ~8:1, `--color-text-subtlest` ~5:1 (metadata only).

## Layout & spacing
- 8px grid: `--space-100` (8) for tight gaps, `--space-200` (16) for card padding, `--space-300` (24) and `--space-400` (32) between sections.
- App frame: 56px top nav (`--size-nav`) with a 1px bottom border; a 240–320px side nav; and content with 24–40px side padding, max ~1200px for pages and full-width for boards.
- Issue cards: padding 12px, 8px between rows, radius `--radius-small` (4px); board columns radius 8px.
- Tables (dynamic table): 14px rows with 8px vertical padding, a 2px `--color-border` header bottom border, and 12px/653 `--color-text-subtle` header labels.
- Modal widths: small 400, medium 600, large 800, x-large 968px; 24px padding; footer buttons right-aligned with 8px gap.

## Motion
Values come from the `atlassian-motion` token theme and the @atlaskit component CSS. Keyframes are named by what they do:
- FadeIn0to100 / FadeOut100to0: opacity.
- ScaleIn95to100 / ScaleOut100to95 and ScaleIn80to100 / ScaleOut100to80: scale with opacity.
- SlideIn{Top|Bottom|Left|Right}8px: translate 8px → 0.
- SlideOut{...}4px: 0 → 4px.
- SlideIn50PercentLeft: translateX(-50%) → 0.
- SlideOut15PercentLeft: 0 → translateX(-15%).
- SlideInBottom2px / SlideOutBottom2px: form messages.

Recipes:
- **Button hover and press:** `background-color, border-color` over `--motion-duration-short` (150ms) `--motion-easing-out-practical`.
- **Inputs:** `background-color, border-color, box-shadow` 150ms out-practical. Checkbox and radio (input-selection) animate bg, border, color, fill, stroke and opacity over 150ms out-practical.
- **Toggle:** the knob's `transform` plus bg, color and opacity over 150ms out-practical. Track hover changes to `--color-bg-neutral-bold-hovered` / `--color-bg-success-bold-hovered`. Reduced motion: none.
- **List and menu items:** hover over `--motion-duration-xxshort` (50ms), pressed over `--motion-duration-xshort` (100ms), both out-practical.
- **Popups (dropdown, popover, tooltip):** enter with SlideIn{dir}8px + FadeIn0to100 over 150ms out-practical (fill backwards), where dir is the side they open from. Exit with SlideOut{dir}4px + FadeOut100to0 over 100ms `--motion-easing-in-practical` (fill forwards).
- **Modal:** the blanket fades in over `--motion-duration-long` (250ms) `--motion-easing-inout-bold`. The dialog uses ScaleIn95to100 over 250ms inout-bold. Exit: ScaleOut100to95 + blanket FadeOut over 200ms in-practical.
- **Flag (toast):** bottom-left stack. Enter with SlideIn50PercentLeft + FadeIn over 250ms `--motion-easing-out-bold`. Exit with SlideOut15PercentLeft + FadeOut over 200ms in-practical. Remaining flags reposition with `transform` 250ms inout-bold.
- **Tabs:** label `color, opacity` over 150ms out-practical. The selected indicator enters with SlideIn8px from the previous tab's side + FadeIn over 150ms out-bold, and the old indicator exits with SlideOut8px + FadeOut over 100ms in-practical.
- **Avatar:** enters with ScaleIn80to100 + FadeIn over 150ms out-practical and exits with ScaleOut100to80 + FadeOut over 100ms in-practical. On hover inside an avatar group, `transform: translateY(-2px)` over 250ms `--motion-easing-spring`.
- **Form messages** (validation): SlideInBottom2px + FadeIn over 150ms; exit over 100ms.
- **Lozenge / label appear:** GridColumnIn80to100 + FadeIn over 150ms out-practical.
- **Icon swap:** cycle-up over `--motion-duration-xlong` (400ms) `--motion-easing-cycle` (SlideIn100PercentBottom / SlideOut100PercentTop).
- **Spinner:** an SVG circle with stroke-width 1.5 and `stroke-dasharray: 60`, rotating `to { transform: rotate(1turn) }` over `--motion-duration-spinner` (0.86s) `--motion-easing-spinner` (cubic-bezier(.4,.15,.6,.85)) infinite. A one-off load-in runs over 1s ease-in-out, fill both, from `rotate(50deg); stroke-dashoffset: 60` to `rotate(230deg); stroke-dashoffset: 50`. Sizes 12/16/24/48/96px.
- **Skeleton:** bg pulses from `--color-skeleton` to `--color-skeleton-subtle` over `--motion-duration-skeleton` (1.5s) linear infinite alternate. Static under reduced motion.

## Components
- button: primary, default, subtle, warning, danger, discovery, compact, icon button, split button, selected, loading, disabled.
- input: text field (default, compact, subtle), with elements before and after, search, invalid with form message, disabled, read-only.
- textarea: textarea with auto resize, invalid and disabled.
- select: select trigger, menu with groups, multi-select with tags, disabled.
- checkbox: checkbox, indeterminate, invalid, disabled, checkbox group.
- radio: radio group with descriptions and disabled option.
- toggle: toggle regular and large, checked, disabled, with label.
- card: Jira issue card, Confluence page card, stat card, empty state.
- nav: top navigation with search and create, side navigation with selected item.
- tabs: tabs with sliding indicator and panels.
- modal: modal dialog with blanket, scale-in entrance, warning and danger variants.
- toast: flags (success, info, warning, error, discovery) with slide-in from the left, and auto-dismiss.
- badge: lozenges (subtle and bold, all appearances), count badges, tags (removable).
- avatar: avatar sizes and shapes, presence and status, avatar group with spring hover.
- tooltip: tooltip with slide-fade popup motion, keyboard shortcut.
- dropdown: dropdown menu with groups, checkbox and radio items, nested hints.
- table: dynamic table with sorting, lozenges, avatars and pagination.
- loading: spinner sizes with load-in, skeleton lines, avatar and card skeletons.
- progress: progress bar, progress tracker (steps), and indeterminate bar.
- section-message: information, success, warning, error, discovery panels with actions.
- board: kanban board columns with issue cards.
- breadcrumbs: breadcrumbs with truncation and page header.
- footer: product footer with links.
