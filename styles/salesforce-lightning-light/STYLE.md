---
name: Salesforce Lightning Light
slug: salesforce-lightning-light
description: Salesforce Lightning Experience (SLDS 1) light theme, the Salesforce CRM look. Gray #f3f3f3 workspace, white 4px-radius cards with a #c9c9c9 hairline and soft drop, brand blue #0176d3 actions, a navigation bar with a bright-blue bottom stripe, the signature chevron Path, 13px system type, 32px controls with accessible #747474 borders, and dense record pages.
tags: [light, crm, enterprise, saas, salesforce, slds, blue, data-dense]
mood: [professional, structured, trustworthy, dense, corporate]
use_cases: [crm, enterprise saas, record detail page, sales pipeline, service console, admin app, business dashboard]
color_scheme: light
fonts: [system-ui]
source:
  type: url
  ref: "https://www.lightningdesignsystem.com (Salesforce Lightning Design System). Values come from @salesforce-ux/design-system 2.26 (design-tokens/dist *.common.js) and from getComputedStyle on SLDS blueprint markup rendered in Chromium with the package's shipped salesforce-lightning-design-system.css. Where computed values differ from the legacy token files (control borders #747474 vs #c9c9c9, error theme #ba0517 vs #ea001e), the computed values are used. Theme: SLDS 1, the default Lightning Experience look; the newer SLDS 2 'Cosmos' theme is not covered. Visual style only, no Salesforce logo or cloud mark; SLDS icons are CC BY-ND 4.0."
  captured: 2026-12-29
---

## Intent
The look of Salesforce Lightning Experience, the world's largest CRM. Work happens on a light gray canvas (`#f3f3f3`). Data sits in white cards with a thin gray border and a short soft shadow, and brand blue (`#0176d3`) marks every primary action and selection. The layout is information-dense, with 13px system type and 32px controls, and is organized around records: a page header with key fields, the chevron Path showing the stage, tabs, and related lists. Choose it for CRMs, service consoles, enterprise admin apps and B2B record-centric products.

## Rules
- Canvas: `--color-background` (#f3f3f3). Cards, tables, modals and dropdowns: `--color-background-alt` (#ffffff).
- Text:
  - `--color-text-default` (#181818): body.
  - `--color-text-weak` (#444444): labels, secondary text and table headers.
  - `--color-text-placeholder` (#747474): placeholders and default icons.
  - `--color-text-link` (#0b5cab): links.
- Borders:
  - Interactive controls (buttons, inputs, checkboxes, comboboxes, pills, dropdown menus, tabs rule) use a 1px `--color-border-input` (#747474), the 3:1-contrast control border.
  - Containers (cards, page header, tables, modal header/footer rules) use `--color-border-container` (#c9c9c9).
  - Dividers use `--color-border` (#e5e5e5).
- Radius: `--radius-medium` (4px) for buttons, inputs, cards, modals, toasts, tooltips and dropdowns; `--radius-small` (2px) for checkboxes; `--radius-pill` for badges and the toggle; `--radius-circle` for avatars and radios. No larger radii.
- Controls are `--size-control` (32px) tall. Button text is 13px/30px with 16px side padding.
- Buttons:
  - Brand: `--color-button-brand` bg and border, white text; hover `--color-button-brand-hover` (#014486), active `--color-button-brand-active` (#032d60).
  - Neutral: white, `--color-border-input` border, text `--color-button-neutral-text` (#0176d3); hover bg `--color-button-neutral-hover`.
  - Outline-brand: white with #0176d3 border and text.
  - Destructive: `--color-button-destructive` (#ba0517) with white text.
  - Disabled: brand buttons turn `--color-button-disabled` (#c9c9c9) with white text; neutral buttons stay white with a #c9c9c9 border and `--color-text-disabled` (#c9c9c9) text.
  - Icon buttons: 32×32 with a #747474 border and icon.
- Inputs and comboboxes: 32px tall, padding 0 16px 0 12px, 1px #747474 border, radius 4, 13px text. Focus: a 2px `--shadow-focus-ring` (0 0 0 2px #0b5cab) around the field. Labels are 12px `--color-text-weak` above the field. Required fields get a `*` in `--color-required` (#ba0517). Error text is 12px.
- Cards: white, 1px `--color-border-container`, radius 4, `--shadow-card` (0 2px 2px rgba(0,0,0,0.1)). Header padding 12px 16px 0 with a 16px/700 title; body padding 0 16px; footer 12px 16px with a top border, holding a centered "View All" link.
- Checkbox: a 16px white box with 2px radius and a #747474 border. When checked the box stays white and shows a 2px `--color-brand-accessible` check mark. Radios are a 16px white circle with a #747474 border, and an 8px `--color-brand-accessible` dot when checked.
- Toggle: a 48×24 pill. Off is `--color-toggle-off` (#939393); on is `--color-brand-accessible`, with a 20px white knob that carries a white check when on.
- Tabs (default): 40px items with 12px side padding and a 1px #747474 rule under the row. The active tab has 700-weight `--color-text-default` text and a 3px `--color-brand-primary` (#1b96ff) bar under it; hover shows a 2px #0176d3 bar and the text stays #444.
- Global navigation (context bar): a 40px white bar with a 3px `--color-brand-primary` bottom stripe and the app name at the left. The active item has a `--color-context-bar-active` tint and a 3px #1b96ff bar on top. The global header above it is a 50px white bar with `--shadow-header`.
- Path: 32px chevron stages with rounded ends. Completed stages are `--color-path-complete` (#3ba755), the current stage `--color-path-current` (#014486) with white text, and stages still to come `--color-path-incomplete` (#f3f3f3) with #181818 text. Completed stages show a check mark and reveal the stage name on hover; Closed Won is #2e844a and Closed Lost #ea001e.
- Data tables: white with a #c9c9c9 border. Header cells are `--color-background` (#f3f3f3), 13px 700 `--color-text-weak`, padding 4px 8px (24px at the first and last cells with the cell-buffer modifier). Rows are separated by a 1px #c9c9c9 rule and hover to `--color-background-row-hover` (#f3f3f3).
- Status uses solid theme fills: info `--color-theme-info` (#747474), success `--color-theme-success` (#2e844a), warning `--color-theme-warning` (#dd7a01, dark text), error `--color-theme-error` (#ba0517) and offline #444, each with white text except warning. Toasts, alert banners and theme badges all use them.
- Modals: white, radius 4. The header has 16px padding and a 2px #c9c9c9 bottom rule with a centered 20px title at regular (400) weight. The footer is `--color-background` with a 2px #c9c9c9 top rule, 12px 16px padding and right-aligned buttons (neutral Cancel, then brand Save). Width is 50% of the viewport (320–640px), with medium ~70% and large ~90%. The backdrop is `--color-backdrop` (rgba(24,24,24,0.5)), the value the shipped CSS computes; the legacy token file lists rgba(126,140,153,0.8).
- Popovers: dropdowns are white with a 1px #747474 border, radius 4, 4px vertical padding and `--shadow-drop`; options are 8px 12px and focus to a #f3f3f3 fill with `--shadow-focus-inset`. Tooltips are `--color-tooltip` (#032d60) with white text and radius 4.
- Spacing uses `--space-*` (2, 4, 8, 12, 16, 24, 32, 48). The page gutter is 12px between cards and 16px inside them.
- Keyboard focus: `--shadow-focus-ring` (0 0 0 2px #0b5cab) on inputs and controls, and the inset white plus #0b5cab ring (`--shadow-focus-inset`) on list options. `--shadow-focus` (0 0 3px #0176d3) is the legacy button-focus token.
- Motion is minimal: state changes over `--motion-duration-quickly` (100ms) to `--motion-duration-promptly` (200ms). Respect `prefers-reduced-motion`.

## Do
- Build record pages: page header (object icon, record name, key fields in a highlights row, action buttons) above the Path, then tabs ("Details", "Related") and cards with related lists.
- Use the global navigation bar with object tabs, and put the app launcher and app name at the left.
- Keep forms in two columns with stacked labels and 12px field spacing.
- Use badges for record status and pills for selected values in multi-select comboboxes.
- Group actions into a button group (neutral buttons joined) and overflow into a menu.

## Don't
- Don't round anything beyond 4px except pills, toggles, badges and avatars.
- Don't use the lighter #c9c9c9 border on interactive controls; controls need the #747474 border.
- Don't use bold colors for large surfaces; brand blue is for actions, selection and the navigation stripe only.
- Don't mix in web fonts; Lightning uses the system font stack since Salesforce Sans was retired.
- Don't recolor or modify SLDS icons (CC BY-ND 4.0); use them as-is with currentColor fills.

## Typography
System font stack (no web font): `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'`.

SLDS font-size scale (`--font-size-1` to `--font-size-11`): 10 · 12 · 13 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 42px.
- Body text 13px (`--font-size-3`) at line-height 1.5 (`--line-height-text`).
- Labels and form help 12px; table headers 13px 700; buttons 13px at a 30px line-height.
- Card titles 16px 700; record page titles 18px 700 (`slds-page-header__title`); modal titles 20px; headings use line-height 1.25 (`--line-height-heading`).
- Weights: 400 regular, 700 bold. There is no semibold.

## Color usage
- Brand blues: `--color-brand-accessible` #0176d3 for buttons, checks and toggles; `--color-brand-primary` #1b96ff for focus borders, active tab bars and the navigation stripe; `--color-brand-accessible-active` #014486 for hover and the current Path stage; `--color-brand-dark` #032d60 for pressed states and tooltips; `--color-brand-background` #eef4ff for light tints.
- Neutrals: #f3f3f3 canvas, white surfaces, #e5e5e5 dividers, #c9c9c9 container borders, #747474 control borders and icons, #444 secondary text, #181818 text.
- Status themes: success #2e844a, warning #dd7a01 (dark text), error #ba0517, info #747474, offline #444; error text #ea001e; success text #2e844a.
- Path: complete #3ba755, current #014486, incomplete #f3f3f3.
- Full palettes (`--palette-*`: blue, neutral, red, green, orange, yellow, purple, pink, teal, cloud-blue, indigo, violet, hot-orange) are for charts and object icon colors (for example account #5867e8).
- Contrast (computed from the hex values): #181818 on white ≈ 17.8:1; #444 on white ≈ 9.7:1; #747474 on white ≈ 4.7:1; white on #0176d3 ≈ 4.6:1.

## Layout & spacing
- Spacing scale (`--space-*`): xxx-small 2, xx-small 4, x-small 8, small 12, medium 16, large 24, x-large 32, xx-large 48.
- App frame: a 50px global header (search, setup, avatar) on top of a 40px global navigation bar with a 3px blue stripe, then a 12px-padded workspace on #f3f3f3.
- Record page: full-width page header card (16px padding, 36px object icon, title 18px 700, a highlights row of label/value pairs), the Path below it, then a two-column grid with a main column (tabs, detail sections) and a narrower side column (related lists, activity) with 12px gutters.
- Forms: two columns, label above field (read-only detail values are 14px with a #c9c9c9 rule below), 12px between fields, and sections with collapsible headers on #f3f3f3.
- Tables: cells 4px 8px, 32px rows, sortable headers with an arrow icon, and row action menus at the right.

## Motion
SLDS durations: instantly 0 · immediately 50ms · quickly 100ms · promptly 200ms · slowly 400ms · paused 3.2s (`--motion-duration-*`). Lightning motion is fast, linear and restrained, with no bounce on content. These values come from the shipped `salesforce-lightning-design-system.css`:
- **Buttons (neutral, brand, outline, destructive, success, border-filled icon):** only `border 0.15s linear`. Background and text color change instantly. Base (link) and container icon buttons have no transition.
- **Inputs (`.slds-input`):** `border 0.1s linear, background-color 0.1s linear`. Checkbox buttons use the same.
- **Toggle:** the track `background-color 0.2s cubic-bezier(0.75, 0, 0.08, 1)`, and the knob slides with `transform 0.2s cubic-bezier(0.75, 0, 0.08, 1)`.
- **Dropdowns and menus:** fade with `opacity 0.1s linear, visibility 0.1s linear`. The selected-item check fades in over `opacity 0.05s ease`.
- **Modals:** `.slds-modal` and `.slds-modal__container` use `opacity 0.1s linear, transform 0.1s linear`; `.slds-fade-in-open` fades in over `opacity 0.1s linear`; slide-up modals use 0.2s linear; the backdrop fades over `opacity 0.4s linear`.
- **Global navigation:**
  - Hover: items change `background-color 0.25s cubic-bezier(0.39, 0.575, 0.565, 1)`.
  - Activation: the active item plays `bkAnim` 0.135s (white, then the blue tint), and its top bar plays `navBounceIn` 0.15s (rising 20px with a fade).
- **Path:** stage titles and stages swap with `transform 0.2s linear` (completed stages show a check icon by default; on hover the check slides out and the stage name slides in). The coaching trigger rotates over 0.4s ease-in-out.
- **Spinner:** 6 dots on three arms rotated 0°, 60° and 120°, on a base rotated 90°. Each dot runs the size-specific `dotsBounceBefore-*` / `dotsBounceAfter-*` keyframes for 1000ms infinite, with delays staggered by 166.67ms (-83.33, 83.33, 250, 416.67, 583.33 and 750ms). The spinner container fades with `opacity 0.2s ease`.
- **Favorites star:** plays `click-favorites-icon` 600ms cubic-bezier(0.46, 0.32, 0, 0.98) when selected. The notification bell has a `bell` swing keyframe.
- **Progress:** wizard progress fills with `width 0.2s ease`.
- Under `prefers-reduced-motion: reduce`, drop transitions and keyframes and show the end state (the spinner as static dots).

## Components
- button: brand, neutral, outline-brand, destructive, success, icon buttons (border-filled, container), button group, stateful, disabled, hover and focus.
- input: text input with label, required, help text, icons, read-only, disabled, error, focus.
- textarea: textarea with label, error, disabled.
- select: combobox (picklist) closed and open with listbox options, multi-select with pills, disabled.
- checkbox: checkbox, checked, indeterminate, disabled, error, checkbox group and checkbox button.
- radio: radio group, radio button group, disabled.
- toggle: toggle on and off with labels, disabled.
- card: card with header icon, title and actions, body, footer "View All", related list card.
- table: data table with header, sortable columns, row selection, row actions, hover, bordered and striped.
- tabs: default tabs, scoped tabs, vertical tabs.
- nav: global header and global navigation bar with app launcher, object tabs and active item.
- path: sales Path with complete, current and incomplete stages and the "Mark Status as Complete" action.
- page-header: record home page header with object icon, title, highlights and actions; object home header.
- modal: modal with header, content, footer, sizes, directional footer, over the backdrop.
- toast: toasts (info, success, warning, error) with icon, details link and close.
- alert: alert banners and scoped notifications (info, warning, error, offline).
- badge: badges (default, inverse, lightest, success, warning, error) and pills.
- avatar: avatar sizes, circle and square, initials, object icons.
- dropdown: menu with items, headers, dividers, checkmarks, icons; button menu trigger.
- tooltip: tooltip and popovers with nubbins (default, warning, error, walkthrough).
- loading: spinners (sizes, brand, inverse) and stencil placeholders.
- progress: progress bar, progress ring, progress indicator steps.
- hero: record page composition with global header, navigation, page header, Path, tabs and related list cards.

