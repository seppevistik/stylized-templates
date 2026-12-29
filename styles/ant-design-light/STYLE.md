---
name: Ant Design Light
slug: ant-design-light
description: Ant Design v5 default light theme for enterprise admin UIs, with a #f5f5f5 layout canvas, white 8px-radius cards with hairline #f0f0f0 borders, a single daybreak-blue primary (#1677ff) with lighter-on-hover and darker-on-press steps, 32px controls at 6px radius, black-alpha text (0.88 / 0.65 / 0.45 / 0.25), a system font stack at 14/22, three-layer soft popup shadows and 0.2s ease-in-out motion with a click "wave".
tags: [light, enterprise, admin, dashboard, data-dense, blue, ant-design, react]
mood: [efficient, neutral, orderly, professional]
use_cases: [admin dashboard, back office, internal tool, b2b saas, data table app, form-heavy app, crm]
color_scheme: light
fonts: [system-ui, SFMono-Regular]
source:
  type: url
  ref: "https://ant.design (docs/spec and component docs). Every token value comes from antd 5.29.3: theme.getDesignToken() with the default algorithm and seed (#1677ff, borderRadius 6, fontSize 14, controlHeight 32, sizeUnit 4), plus the component CSS extracted with @ant-design/cssinjs from server-rendered antd components, and the component token defaults in antd/lib/*/style. Icons are the official @ant-design/icons-svg outlined set. Visual style only, no Ant Group logos."
  captured: 2026-12-29
---

## Intent
Ant Design is the enterprise design language behind thousands of React admin consoles. It is calm, neutral and information-dense:
- The canvas is a light grey layout (`#f5f5f5`) holding white containers.
- Text is pure black at stepped opacities.
- One blue does all the interactive work.

Shapes are modestly rounded (6px controls, 8px containers). Borders are hairlines and shadows are reserved for floating layers. Choose it for back offices, dashboards, CRUD tools and B2B SaaS, where tables, forms and filters dominate and clarity beats personality.

## Rules
- Colors come only from `--color-*` and `--palette-*`. The page background is `--color-bg-layout` (#f5f5f5). Cards, tables, panels, inputs and the light header and sider use `--color-bg-container` (#ffffff). Popups use `--color-bg-elevated` (#ffffff).
- Text is black alpha, never grey hex:
  - `--color-text` (0.88): body and headings.
  - `--color-text-secondary` (0.65): labels and secondary text.
  - `--color-text-tertiary` (0.45): descriptions, icons and placeholders of meta text.
  - `--color-text-quaternary` (0.25): placeholders and disabled text.
- Borders:
  - `--color-border` (#d9d9d9) for control borders: buttons, inputs, selects, checkboxes, tags.
  - `--color-border-secondary` (#f0f0f0) for container borders and dividers: cards, table rows, card heads.
  - `--color-split` (rgba(5,5,5,0.06)) for menu and tab separators.
- Primary interaction: `--color-primary` (#1677ff). Hover always moves one step lighter (`--color-primary-hover` #4096ff) and press one step darker (`--color-primary-active` #0958d9). Never use overlays or opacity for hover on colored controls. Neutral controls hover by changing border and text to `--color-primary-hover`.
- Radius:
  - `--radius-base` (6px): buttons, inputs, selects, pagination items, segmented control, tooltip.
  - `--radius-lg` (8px): cards, modals, alerts, tables, dropdown panels, menu items, large buttons.
  - `--radius-sm` (4px): small buttons, tags, checkboxes, dropdown and select options, segmented items.
  - `--radius-full`: only switches, badges, avatars, progress bars and circular buttons.
- Sizes: controls are `--control-height-base` (32px); small 24px; large 40px. Body text is `--font-size-base` 14px with a 22px line height (`--font-height-base`).
- Buttons: height 32px, padding `0 15px`, 1px border, radius 6px, 14px regular weight, 8px icon gap.
  - Default: white, `--color-border` border, `--color-text`; hover border and text `--color-primary-hover`; active `--color-primary-active`; shadow `--shadow-button-default`.
  - Primary: `--color-primary` bg, white text, `--shadow-button-primary`.
  - Dashed: default with a dashed border.
  - Text: no border, `--color-text`; hover bg `--color-fill-tertiary` (0.04), active bg `--color-bg-text-active` (0.15).
  - Link: `--color-primary` text.
  - Danger: `--color-error` instead of primary.
  - Disabled: bg `--color-bg-container-disabled`, border `--color-border`, text `--color-text-disabled`, no shadow.
- Inputs and selects: padding `4px 11px` (32px total), 1px `--color-border`, radius 6px, white. Hover border `--color-primary-hover`. Focus border `--color-primary` plus `box-shadow: 0 0 0 2px var(--color-control-outline)`. Error status uses `--color-error` border and a `--color-error-outline` glow; warning uses `--color-warning` and `--color-warning-outline`.
- Keyboard focus on buttons, checkboxes, radios, switches and steps: `outline: 3px solid var(--color-primary-border); outline-offset: 1px` (tabs use `outline-offset: -3px`). Show it on `:focus-visible` only.
- Shadows only on floating layers:
  - `--shadow-secondary` on dropdowns, selects, popovers, modals, messages and notifications.
  - `--shadow-card` on hoverable cards on hover.
  - `--shadow-tertiary` on the selected segmented item.
  - Resting cards, tables and panels are flat with a 1px `--color-border-secondary` border or none.
- Selection and active states use the primary tints: menu and select option selected bg `--color-control-item-bg-active` (#e6f4ff) with `--color-primary` text; hover rows and items `--color-control-item-bg-hover` (rgba(0,0,0,0.04)). Table rows hover to `--color-table-row-hover-bg` (#fafafa); selected rows use #e6f4ff.
- Status colors always come as a triple: `--color-<status>-bg`, `--color-<status>-border` and `--color-<status>` (success #52c41a, warning #faad14, error #ff4d4f, info #1677ff). Alerts, status tags and result icons use them.
- Preset tags (blue, green, gold, red…) use palette step 1 for the bg, step 3 for the border and step 7 for the text, e.g. blue `--palette-blue-1` / `--palette-blue-3` / `--palette-blue-7`.
- Spacing uses `--space-*` (4, 8, 12, 16, 20, 24, 32, 48). Container padding is 24px (cards, modal sides, page content) and component gaps are 8px.
- Motion: most transitions are `all var(--motion-duration-mid) var(--motion-ease-in-out)` (0.2s). Popups enter with `--motion-ease-out-quint` (slide-up) or `--motion-ease-out-circ` (zoom). Respect `prefers-reduced-motion`.
- Icons are Ant Design outlined icons, 1em (14px inline, 16px in alerts and messages), `fill: currentColor`, `--color-icon` (0.45) when decorative and `--color-icon-hover` on hover. Status icons use the filled set.

## Do
- Frame admin apps with Layout:
  - Sider: dark (`--color-layout-sider-bg` #001529, 200px, collapses to 80px) or light, with an inline Menu.
  - Header: 64px, white with a bottom split line or dark #001529.
  - Content: on `--color-bg-layout` with 24px padding, holding white cards.
- Put a breadcrumb and page title (heading4 20/28 600) at the top of content; put filters in a card above tables.
- Keep one primary button per action group. Put it rightmost in modal footers and leftmost in form actions.
- Use Tables with a #fafafa header (600 weight), 1px #f0f0f0 row dividers, 16px cell padding (middle 12/8, small 8) and right-aligned pagination below.
- Use Message for brief global feedback, Notification for richer async results, and Alert for inline page-level status.
- Use Tag for categories and status, Badge for counts, and Statistic for KPI tiles (14px tertiary title, 24px value).

## Don't
- Don't use grey hex for text or icons; use the black-alpha text tokens.
- Don't add shadows to resting cards, tables or buttons beyond the 2px button drop shadow.
- Don't use pill-shaped rectangular buttons or inputs (round shape is only for explicit `shape="round"` and circle icon buttons).
- Don't darken hover states; antd hover is lighter, press is darker.
- Don't mix the primary blue with other saturated accents for interactive elements; preset palettes are for tags, charts and avatars only.
- Don't exceed 16px body text in data views or drop below the 32px control height for primary inputs.

## Typography
Ant Design uses the platform system font stack and loads no web font:

`--font-family`: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'. Code uses `--font-family-code` ('SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace).

Scale (size / line-height, weight):
- Small 12/20 (`--font-size-sm`, `--line-height-sm` 1.6667): tags, table footers, captions.
- Base 14/22 (`--font-size-base`, `--line-height-base` 1.5714): body, controls, tables.
- Large 16/24 (`--font-size-lg`, `--line-height-lg` 1.5): card titles, modal titles, large controls, alert titles with a description.
- XL 20 (`--font-size-xl`).
- Headings, all weight 600 (`--font-weight-strong`):
  - h1 38/46 (`--line-height-heading1` 1.2105)
  - h2 30/38 (1.2667)
  - h3 24/32 (1.3333)
  - h4 20/28 (1.4)
  - h5 16/24 (1.5)
- Strong text and table headers are 600. The active tab simulates bold with `text-shadow: 0 0 0.25px currentcolor`, so its width doesn't shift.

## Color usage
- About 90% neutral: grey canvas, white containers, black-alpha text, #d9d9d9 / #f0f0f0 lines.
- Primary ramp (daybreak blue): `--palette-blue-1` #e6f4ff (selected backgrounds), -2 #bae0ff (selected hover), -3 #91caff (focus ring, primary border), -4 #69b1ff, -5 #4096ff (hover), -6 #1677ff (primary), -7 #0958d9 (active), -8 to -10 for dark text on tints.
- Status:
  - success #52c41a on #f6ffed with #b7eb8f border
  - warning #faad14 on #fffbe6 with #ffe58f
  - error #ff4d4f on #fff2f0 with #ffccc7
  - info is the primary ramp
- Fills: `--color-fill-secondary` (0.06) for progress rails, skeletons and text-button hover; `--color-fill-tertiary` (0.04) for list hover and disabled bg; `--color-fill-alter` (0.02) for input addons and description labels; `--color-fill` (0.15) for pressed text buttons.
- Overlays: `--color-bg-mask` rgba(0,0,0,0.45) behind modals and drawers; `--color-bg-spotlight` rgba(0,0,0,0.85) for tooltips with white text.
- Dark navigation: `--color-layout-header-bg` / `--color-layout-sider-bg` #001529, submenu #000c17, the collapse trigger #002140, item text `--color-menu-dark-item-color` (white at 0.65), selected item bg `--color-primary` with white text.
- Contrast: text 0.88 on white ≈ 15:1; secondary 0.65 ≈ 6:1; tertiary 0.45 ≈ 3.5:1 (meta text only). White on #1677ff ≈ 4.1:1, which is what antd ships even though it falls below AA 4.5:1 for 14px text.

## Layout & spacing
- 4px base unit (`sizeUnit` 4, `sizeStep` 4): `--space-xxs` 4, `xs` 8, `sm` 12, `base`/`ms` 16, `md` 20, `lg` 24, `xl` 32, `xxl` 48.
- 24-column grid. Breakpoints: xs 480, sm 576, md 768, lg 992, xl 1200, xxl 1600 (`--breakpoint-*`).
- Layout header 64px with 50px inline padding; sider 200px wide (collapsed 80px); content padding 24px; footer padding 24px 50px, centered text on `--color-bg-layout`.
- Cards: head min-height 56px, padding 0 24px, 16px/600 title, bottom border #f0f0f0; body padding 24px. Small cards: head 38px, body 12px.
- Forms: vertical layout puts the label above with 8px below it (label 14/22 `--color-text`, required mark `--color-error`); horizontal uses a right-aligned label with a colon. Form items are 24px apart. Help and error text is 14px below the control.
- Tables: cells padding 16px (middle 12px 8px, small 8px). Header #fafafa, 600 weight, with 1px column separators at 1.6em height. Pagination 32px items, 8px gap, right-aligned 16px below.
- Modal: default width 520px, top 100px, padding 20px 24px, title 16/24 600 with 8px below, footer 12px above with buttons 8px apart, close button 32×32 at 12px from the top-right with a 16px icon. Confirm modals (default theme): 22px status icon, 12px gap to the title, buttons 12px below the content.

## Motion
Tokens: `--motion-duration-fast` 0.1s, `--motion-duration-mid` 0.2s, `--motion-duration-slow` 0.3s. Easing:
- ease-in-out (0.645, 0.045, 0.355, 1): the default.
- ease-out (0.215, 0.61, 0.355, 1).
- ease-out-circ (0.08, 0.82, 0.17, 1).
- ease-in-out-circ (0.78, 0.14, 0.15, 0.86).
- ease-out-back (0.12, 0.4, 0.29, 1.46).
- ease-in-back (0.71, -0.46, 0.88, 0.6).
- ease-out-quint (0.23, 1, 0.32, 1).
- ease-in-quint (0.755, 0.05, 0.855, 0.06).

Component recipes (from antd 5.29.3 styles):
- **Controls:** buttons, inputs and tags transition `all 0.2s ease-in-out`. Focus-visible outlines appear instantly (`transition: outline-offset 0s, outline 0s`).
- **Wave (click feedback):** on button, checkbox, radio and switch clicks, a clone of the element's border box starts at `box-shadow: 0 0 0 0 currentcolor; opacity: 0.2` (color `--color-primary`) and transitions to `box-shadow: 0 0 0 6px currentcolor; opacity: 0` with `box-shadow 0.4s ease-out-circ, opacity 2s ease-out-circ`.
- **Checkbox:** the check mark scales in with `transform: rotate(45deg) scale(1)` over 0.2s `ease-out-back` after a 0.1s delay, and scales out over 0.1s `ease-in-back`.
- **Switch:** the 18px handle slides over 0.2s ease-in-out; the track color changes over 0.2s.
- **Popups:** dropdowns and selects slide up (scaleY 0.8 → 1, opacity 0 → 1) over 0.2s `ease-out-quint`. Modals zoom from scale 0.2 with opacity over 0.3s `ease-out-circ`, and the mask fades in over 0.2s linear (`antFadeIn`). Tooltips zoom from scale 0.8 (`zoom-big-fast`) over `--motion-duration-fast` (0.1s).
- **Tabs ink bar:** slides `left`/`width` over 0.3s ease-in-out.
- **Inline menu:** expands height over 0.3s, and the submenu arrow rotates over 0.3s.
- **Progress:** the bar width animates over 0.3s `ease-in-out-circ`; active bars show a white shimmer sweeping over 2.4s.
- **Spin:** the container of four 9px dots rotates to 405° over 1.2s linear infinite, and each dot pulses opacity 0.3 → 1 over 1s alternating, staggered by 0.4s.
- **Skeleton:** a gradient sweep (`fill-secondary` → `fill` → `fill-secondary`) over 1.4s ease infinite.

Under `prefers-reduced-motion`, antd keeps transitions. This style removes the wave, the spin rotation and the shimmer, and keeps only color changes.

## Components
- button: primary, default, dashed, text, link, danger, icon-only circle and square, with icon, sizes small/middle/large, loading, disabled, block, button group.
- input: input with prefix and suffix icons, addon before and after, password, search, allow clear, sizes, error and warning status, filled variant, disabled.
- textarea: textarea with show count, auto size, status, disabled.
- select: single and multiple select with tags, open dropdown with selected and active options, search, sizes, disabled.
- checkbox: checkbox, checked, indeterminate, disabled, check-all group.
- radio: radio group, radio buttons (outline and solid), disabled.
- toggle: switch default, checked, small, loading, with text, disabled.
- segmented: segmented control with icons, sizes, block, disabled item.
- card: basic card with title and extra, actions bar, cover image card, inner card, grid card, size small, borderless on grey, hoverable.
- table: table with selection, sorting, filters, ellipsis, status tags, actions column, pagination, sizes.
- tabs: line tabs with ink bar, card tabs, editable card tabs, sizes, extra content, icons.
- nav: top header with horizontal menu, breadcrumb, page header with title, extra actions and tabs.
- sidebar: admin layout with dark and light sider, inline menu with submenu, selected item, collapsed sider with trigger.
- modal: basic modal with footer, confirm modals (info, success, error, warning), drawer.
- alert: alert types success, info, warning, error, with description, closable, with action, banner.
- toast: message notices (info, success, error, warning, loading) and notifications with icon, actions and close.
- badge: count badge, overflow, dot, status badge, ribbon.
- tag: default, closable, preset colors, status colors (success, processing, error, warning), checkable tags, with icon.
- avatar: avatar sizes, shapes, icon, letter, image placeholder, avatar group with overflow.
- tooltip: tooltip placements, color tooltip, popover with title and content, popconfirm.
- dropdown: dropdown menu with icons, divider, danger item, submenu, dropdown button.
- progress: line progress (normal, active, success, exception, small), circle and dashboard progress, steps progress.
- steps: horizontal steps (finish, process, wait, error), vertical steps with description, small size, dot style.
- loading: spin sizes, spin with tip over content, skeleton (paragraph, avatar, button, active).
- form: vertical and horizontal forms with labels, required marks, help and validation messages, inline search form.
- hero: admin dashboard page composition with statistic cards, chart placeholder card and recent orders table.
