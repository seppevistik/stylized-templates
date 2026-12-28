---
name: Style Name
slug: style-slug
description: One sentence describing the look and feel.
tags: [tag-one, tag-two]
mood: [mood-one]
use_cases: [landing page]
color_scheme: light
fonts: [system-ui]
source:
  type: manual
  ref:
  captured: 2026-01-01
---

<!-- Replace every placeholder. Keep all headings below, in this order. -->

## Intent
<!-- 2-4 sentences: what the style feels like and when to choose it. -->
Describe the feeling and the projects this style suits.

## Rules
<!-- Hard, checkable constraints that transfer to any framework. Concrete values, not adjectives. -->
- Borders: 1px solid `--color-border`.
- Corners: `--radius-md` everywhere; no pill shapes.

## Do
- Use the spacing scale only (`--space-*`).

## Don't
- Don't introduce colors outside the tokens.

## Typography
<!-- Families, weights, sizes, letter-spacing, how fonts are loaded (e.g. Google Fonts link). -->
Body and headings use `--font-body` / `--font-heading`.

## Color usage
<!-- Which token is used where; ratios; contrast notes. -->
Background `--color-background`, text `--color-text`, actions `--color-primary`.

## Layout & spacing
<!-- Grid, max widths, density, section rhythm. -->
4px base grid via `--space-*`.

## Motion
<!-- Durations, easing, what animates. "None" is a valid answer. -->
Hover transitions use `--motion-duration-fast`.

## Components
<!-- One line per file in components/. -->
- button: primary and secondary actions.
