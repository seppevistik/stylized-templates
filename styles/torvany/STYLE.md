---
name: Torvany
slug: torvany
description: Modern project-management SaaS look from torvany.com, with deep ink (#0b1120) hero surfaces, teal brand buttons with soft glow, amber accents, Geist type with tight display tracking, hairline inset rings, generous 12–24px radii and smooth staggered rise-in motion.
tags: [light, saas, productivity, project-management, teal, modern, marketing]
mood: [confident, modern, friendly, focused]
use_cases: [saas landing page, project management app, kanban board, pricing page, dashboard, product marketing site]
color_scheme: light
fonts: [Geist, Geist Mono]
source:
  type: url
  ref: "https://torvany.com (live site HTML/CSS and computed styles) plus the app source (src/app/globals.css, src/components/ui.tsx, toast.tsx, row-menu.tsx, info-tip.tsx), captured 2026-12-28."
  captured: 2026-12-28
---

## Intent
A crisp, contemporary SaaS style for a project-management product. Marketing heroes sit on deep ink with a glowing teal call to action and a shimmering amber-to-teal headline word. Below that, the product UI is clean and light: white cards outlined by hairline slate rings, teal for action and selection, and amber for highlights. Geist gives tight, confident headlines, and motion is smooth and staggered. Choose it for SaaS marketing sites, kanban and list apps, pricing pages and dashboards.

## Rules
- Light surfaces: page `--color-slate-50`, cards and panels `--color-white`. Dark surfaces (hero, Pro plan card, footer, header over hero) use `--color-ink`, with `--color-dk-surface` / `--color-dk-raised` for nested dark panels.
- Text on light: headings `--color-slate-900`, body `--color-slate-600`, secondary `--color-slate-500`, metadata `--color-slate-400`. On dark: `--color-white` headings, `--color-slate-300` body.
- Outline cards and controls with a hairline inset ring, `box-shadow: var(--shadow-ring)` (1px `--color-slate-200`), not CSS borders. Use `--shadow-ring-dark` on dark. Use `border-bottom: 1px solid var(--color-slate-100)` only for dividers and the header.
- App buttons (`ui.tsx`): `inline-flex`, radius `--radius-lg`, 14px weight 500, `transition-colors` 150ms. Sizes: md 40px (`--size-control`, padding 0 16px, 8px gap) and sm 32px (`--size-control-sm`, padding 0 10px, 6px gap).
  - Primary: `--color-brand-600` bg, white text, `--shadow-sm`; hover `--color-brand-700`, active `--color-brand-900`, disabled at 50% bg opacity.
  - Secondary: white with a 1px inset `--color-slate-300` ring (`--shadow-ring-input`) plus `--shadow-sm`, `--color-slate-700` text, `--color-slate-50` on hover.
  - Ghost: `--color-slate-600` text, hover `--color-slate-100` bg with `--color-slate-900` text.
  - Danger: `--color-red-600`, hover `--color-red-700`.
  - Loading adds a 16px spinner icon before the label and disables the button.
- Marketing header CTA: 36px (`--size-control-header`) brand-600, radius lg, `--shadow-brand`.
- Primary button on dark: `--color-brand-400` bg, `--color-ink` text, 600 weight, radius `--radius-xl`, 44px, shadow `--shadow-glow`. On hover it lifts `translateY(-1px)` and turns `--color-brand-300`.
- Secondary button on dark (marketing): `rgba(11,17,32,0.4)` with `--shadow-ring-dark`, `--color-slate-200` text, `rgba(255,255,255,0.1)` on hover.
- Inputs (`inputClass`): radius `--radius-lg`, no border, white bg, padding 8px 12px, 14px `--color-slate-900`, `--shadow-sm` plus a 1px inset `--color-slate-300` ring. Focus switches to a 2px inset `--color-brand-500` ring (`--shadow-ring-input-focus`) with no outline. Error rings are `--color-red-400` (focus `--color-red-500`), with a 14px `--color-red-600` message. Disabled: `--color-slate-50` bg and `--color-slate-500` text. Labels are 14px 500 `--color-slate-700`; hints are 12px `--color-slate-500`, 6px apart.
- Floating layers: menus are white, radius `--radius-xl`, padding 4px, `--shadow-lg` with a 1px `--color-slate-200` ring. Tooltips are `--color-slate-900`, radius xl, padding 12px, 12px white text at relaxed leading, `--shadow-lg`. Toasts are `--color-slate-900`, radius xl, padding 12px 16px, 14px white text, `--shadow-lg`, max-width 384px, stacked bottom-right (centred on mobile) with an 8px gap. Dialogs are white, radius `--radius-2xl`, `--shadow-2xl`, on a `--color-backdrop` backdrop with `blur(2px)`; they have a header at 24px/20px padding, 16px 600 title and 14px slate-500 description, and a footer on `--color-slate-50` with a slate-100 top border and right-aligned buttons.
- Text links and inline CTAs: `--color-brand-700`, weight 600, with a trailing arrow that moves 2px right on hover.
- Radii: `--radius-md` (6px) chips, tags and view-switcher items; `--radius-lg` (8px) small buttons, inputs and kanban cards; `--radius-xl` (12px) hero buttons, menus and board columns; `--radius-2xl` (16px) modals and notices; `--radius-3xl` (24px) feature and pricing cards; `--radius-full` pills, badges, avatars, segmented toggles and switches.
- Focus-visible everywhere (app `:focus-visible`): `outline: 2px solid var(--color-brand-500); outline-offset: 2px`. Deep-linked sections flash `--shadow-highlight` for about 2s, then fade it with `transition: box-shadow 0.6s ease-out`.
- Type: `--font-sans` (Geist). Hero 76px / 1.02 / 600 with `--tracking-hero`; section titles 36–48px 600 with `--tracking-display`; UI text 14px 500; body 16–18px 400 at `--line-height-relaxed`. Use `--font-mono` for issue keys (WEB-9), eyebrows and code.
- Section eyebrow: 12px mono uppercase `--tracking-wider` `--color-brand-700`, preceded by a 24px 1px rule.
- Status and priority tags: pale bg-50 plus a 1px inset ring in the 200 shade and 700 text (High = orange, Low = slate, Done = emerald, Blocked = red), 10–12px weight 600, radius `--radius-sm` or `--radius-full`.
- Gradients appear only in marketing: `--gradient-sheen` on one hero word (as clipped text), `--gradient-plan-ring` around the featured pricing plan, and radial teal glows behind the hero. Never use them on app controls.
- Motion uses only the `--motion-*` tokens. Enter: rise 12px plus fade over `--motion-duration-enter` with `--motion-ease-smooth`, staggered by `--motion-stagger`. Hover: 150ms `--motion-ease`. Under `prefers-reduced-motion: reduce`, set every animation and transition duration to 1ms (`!important`, as the app does), drop stagger delays, and hold infinite loops (sheen, dots, rings) still with `animation: none`.

## Do
- Open marketing pages with a dark ink hero: an eyebrow pill ("hosted in the EU" with a teal icon), a huge two-line headline with one sheen word, a slate-300 subcopy, a glowing primary CTA plus a secondary, and a row of teal-check reassurances.
- Show the product UI framed in a browser chrome card (white, rounded-2xl, slate ring, traffic-light dots, URL pill) that rises in with scale 0.97 → 1.
- Use kanban boards: slate-50 columns with a coloured status dot, title and count pill; white ring cards with a mono key, title, priority tag, date chip and 16–20px initials avatar.
- Use a segmented pill toggle for billing (Monthly / Annual with a green "Save 20%" pill).
- Mark the featured pricing plan with a dark ink card, a "Most popular" amber pill and a teal decorative ring.

## Don't
- Don't use heavy drop shadows on resting cards; rings plus `--shadow-sm` at most.
- Don't use more than one glowing CTA per view.
- Don't use pure black; dark surfaces are `--color-ink`.
- Don't set headlines with default tracking; display sizes always use negative tracking.
- Don't animate without the reduced-motion guard, and don't use bouncy easing except the intro `--motion-ease-pop`.

## Typography
Load Geist and Geist Mono from Google Fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```
Scale:
- Hero: 76px / 1.02 / 600, tracking -0.045em (mobile 42px / 1.04).
- Display: 48px / 1.05 / 600, tracking -0.035em to -0.05em.
- H2: 36px / 1.1 / 600, tracking -0.035em. H3: 20–24px / 1.3 / 600, tracking -0.025em.
- Lead: 18px / 1.625 / 400, slate-500 (on dark: slate-300). Body: 16px / 1.625 / 400.
- UI: 14px / 20px / 500. Small UI: 13px / 18px / 500. Caption: 12px / 16px / 500.
- Board micro text: 10–11px / 14px / 500; keys in mono at 9–10px.
- Eyebrow: mono 12px / 16px / 500, uppercase, tracking 0.05em.

## Color usage
- Teal brand: `--color-brand-600` is the primary action and selected states on light; `--color-brand-400` is the CTA on dark and the accent glow; `--color-brand-50` / `--color-brand-700` form selected-chip pairs (view switcher, active nav).
- Amber accent: `--color-accent-400` for "Most popular", highlights and timeline bars; `--color-accent-50` / `--color-accent-800` for pale badges ("Founder price").
- Ink `--color-ink` for dark sections and for text on brand-400.
- Slate does the structural work: rings `slate-200`, dividers `slate-100`, columns and hover `slate-50`, muted text `slate-500`.
- Status colours: emerald (done, success, savings), red (blocked, errors), orange (high priority), sky and indigo (info and labels).
- Contrast: slate-600 on white ≈ 7.5:1, slate-500 ≈ 4.8:1, white on brand-600 ≈ 5:1, ink on brand-400 ≈ 10:1.

## Layout & spacing
- 4px base (`--space-*`). Container max ~1104px (`--size-container`) with 24px side padding; marketing sections 96–128px apart.
- Header: 64px, white with a `--color-slate-100` bottom border (ink and `--color-border-dark` over the hero). Logo left, centred nav (14px 500 slate-600 → slate-900 on hover), language pill, "Log in" text link and a 36px "Start free" button on the right.
- Feature grids: a bento of 24px-radius cards (white or slate-50 ring cards, one teal brand-600 card, one ink card), 16px gaps, 32px padding.
- Pricing: three columns with a 16px gap, 24px-radius cards with 28–32px padding, the price at 48px 600 with tight tracking.
- App: a 240px sidebar, a 56px top bar with a view switcher (Board / List / Timeline), and board columns 280–320px wide with 12px gaps.

## Motion
Values are taken from torvany.com's CSS keyframes and transitions:
- **Default transition:** 150ms `cubic-bezier(0.4, 0, 0.2, 1)` (`--motion-ease`) on colour, background, border and shadow. Transforms use `--motion-duration-base` (300ms).
- **Primary CTA hover:** `transform: translateY(-1px)` plus the bg change over 150ms; the arrow icon shifts `translateX(2px)`.
- **Page-load rise (`lp-rise`):** `@keyframes lp-rise { 0% { opacity: 0; transform: translateY(12px) } }` over 0.45s `--motion-ease-smooth` (cubic-bezier(.2,.8,.2,1)), fill both, with `animation-delay: calc(var(--d) * 50ms)`. A product frame uses `lp-frame` (from `opacity: 0; transform: translateY(24px) scale(.97)`).
- **Scroll reveal:** hidden elements sit at `opacity: 0; transform: translateY(20px)`, then reveal with `transition: opacity .6s ease-out, transform .6s cubic-bezier(.2,.8,.2,1)`, staggered `calc(var(--i) * 80ms)`.
- **Menus, dialogs and toasts (`animate-pop-in`):** `@keyframes pop-in { from { transform: translateY(6px) scale(0.98); opacity: 0 } to { transform: none; opacity: 1 } }` over 150ms ease-out (`--motion-duration-fast`, `--motion-ease-out`). Dialogs use it via `dialog[open]`. `animate-fade-in` is opacity-only over 150ms ease-out.
- **Side panels (`animate-slide-in`):** `from { transform: translateX(24px); opacity: 0 }` over `--motion-duration-slide` (200ms) `--motion-ease-smooth`.
- **Determinate progress (app):** a 6px `--color-slate-100` track, radius full, with the fill animating `transition: width var(--motion-duration-progress)` (500ms).
- **Wizard / step change:** `step-next` from `opacity: 0; translate(32px)` and `step-back` from `-32px`, both to none, over `--motion-duration-step` (280ms) `--motion-ease-smooth`.
- **Kanban move:** `lp-move-out` lifts the card to `translateY(-3px) rotate(-2deg) scale(1.04)` with `--shadow-drag` at 35%, then exits `translate(45%)` with fade. `lp-move-in` enters from `translate(-45%) rotate(-2deg) scale(1.04)` with opacity 0.
- **Progress bars:** `transform-origin: 0; transition: transform .7s cubic-bezier(.2,.8,.2,1)` on `scaleX`.
- **Typing dots:** `@keyframes lp-dot { 50% { opacity: .4; transform: translateY(-3px) } }` over 1s ease-in-out infinite, staggered. Caret blink is 1s step-end infinite.
- **Headline sheen:** `--gradient-sheen` clipped to text, `background-size: 200% 100%`, `@keyframes lp-sheen { 50% { background-position: 100% 0 } }` over 8s ease-in-out infinite.
- **Intro pop:** `tv-pop` from `opacity: 0; scale(.6)` over 0.45s `--motion-ease-pop` (cubic-bezier(.2,.8,.2,1.2)). Ring draw animates `stroke-dashoffset` → 0. Cover slide uses `scaleX(0)` → none over 0.55s `--motion-ease-slide`.
- **Feedback micro-interactions:** `fb-bump` (40% `scale(1.03, .96)`) and `fb-pulse` (35% `scale(1.14)`).
- **Spinner:** a lucide `Loader2` arc icon (16px, a 3/4 circle with rounded caps) running `@keyframes spin { to { transform: rotate(360deg) } }` over 1s linear infinite.
- **Cookie / privacy notice:** `privacy-notice-in` (from `opacity: 0; translateY(20px)`) over 400ms ease-out, only under `prefers-reduced-motion: no-preference`.
- **Header:** `background-color` and `border-color` transition over 0.3s when it scrolls over the dark hero.

## Components
- button: primary (light and dark/glow), secondary (light and dark), ghost, link with arrow, sizes, icon-only, loading, disabled.
- input: text input with label and hint, leading icon, error, disabled, search with ⌘K hint.
- textarea: textarea with counter and error.
- select: select trigger and listbox menu with pop-in.
- checkbox: checkbox with teal check, indeterminate, disabled.
- radio: radio group and radio cards.
- toggle: switch and segmented pill toggle (Monthly / Annual).
- card: feature bento cards, browser-frame product card, stat card.
- nav: marketing header (light and over-dark), app sidebar and top bar with view switcher.
- tabs: view switcher (Board / List / Timeline) and underline tabs.
- modal: dialog with pop-in and overlay, confirm variant.
- toast: toasts with pop-in, and the cookie / privacy notice.
- badge: priority and status tags, plan badges, eyebrow pill, count pills.
- avatar: initials avatars in bright colours, sizes, stack, presence.
- tooltip: dark ink tooltip.
- dropdown: menu with pop-in, icons, shortcuts and danger item.
- table: list view table with status, assignee and due date.
- loading: spinner, skeleton pulse, typing dots.
- board: kanban board with columns, cards and move animation.
- pricing: billing toggle and plan cards with the featured dark plan.
- hero: dark ink hero with sheen headline, glow CTA and product frame.
- progress: progress bars with scaleX transition, and steps.
- footer: site footer with columns and newsletter.
