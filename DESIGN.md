---
name: PART PICKER
description: Checked PC builds, fold by fold — a paper mechanism for choosing compatible parts.
colors:
  paper: "#f4f0e7"
  fold: "#fafaf7"
  ink: "#2a2f28"
  ink-deep: "#1f241e"
  ink-soft: "#5f695e"
  ink-faint: "#879184"
  sage: "#90a48e"
  sage-deep: "#627f68"
  sage-tint: "#dde6da"
  line: "#ccd4c8"
  warm: "#f1e3dc"
  warm-ink: "#7d3f35"
typography:
  display:
    fontFamily: "IM Fell English SC, Georgia, serif"
    fontSize: "clamp(1.9rem, 4.2vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "IM Fell English SC, Georgia, serif"
    fontSize: "clamp(1.75rem, 2.5vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.22
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.4vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.58
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.18em"
rounded:
  focus: "5px"
  tab: "10px"
  slot: "14px"
  fold: "16px"
  panel: "26px"
  stage: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "34px"
  gutter: "24px"
  hero: "clamp(56px, 8vw, 104px)"
  section: "clamp(76px, 10vw, 140px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.fold}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.fold}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-sage:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  slot:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.slot}"
    padding: "12px 16px"
  slot-active:
    backgroundColor: "{colors.sage-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.slot}"
    padding: "12px 16px"
  part-fold:
    backgroundColor: "{colors.fold}"
    textColor: "{colors.ink}"
    rounded: "14px 16px 16px 14px"
    padding: "0"
  fold-panel:
    backgroundColor: "{colors.fold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "34px"
  budget-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.fold}"
    padding: "0 20px"
---

# Design System: PART PICKER

## Overview

**Creative North Star: "Cranked Steps"**

PART PICKER reads like a small tabletop paper machine that has been opened on a workbench. A kraft-cream ground holds cut-white paper folds, a ruled crank line, and one sage fold that marks the active part. The page does not borrow the glossy language of PC configurators: no lit product plinths, no glass panels, no neon status lights. It earns trust by showing the mechanism — budget, one part at a time, and the hard checks that decide whether the joints meet.

The system is tactile but restrained. Ink is charcoal rather than black, shadows are soft cast shadows with an offset, and labels are letterpress-cap mono set on tabs and folded strips. The display face is hand-cut and compressed; body copy is a readable workhorse; labels are measured and uppercase. Density alternates between open two-column hero space, tight ruled result rows, and a quieter manual wizard with a visible rail.

**Key Characteristics:**
- Kraft-paper ground with cut-white folds and one sage active fold.
- Hand-cut display caps, workhorse body copy, measured mono labels.
- Tabs, slots, ruled lines, and crank geometry instead of generic card chrome.
- Soft cast shadows and paper grain; no gradients, glass, or neon.
- One authored reveal — a fold opening — used at results and step changes.

## Colors

The palette is a paper shop's working set: kraft ground, cut sheet white, charcoal ink, and one sage mechanical accent. Warm reds appear only as error ink.

### Primary
- **Sage Fold** (`#90a48e`): Marks the active mechanism — the selected preset, the power-check fold, the primary donation action, and hover accents. It is the only chromatic accent.
- **Deep Sage** (`#627f68`): The darker ink for the hero's final line, focus rings, tab borders, and text that must stay legible on pale paper.

### Secondary
- **Cut Sheet** (`#fafaf7`): Panels, result sheets, part tiles, and tab faces. It sits one layer above the kraft ground.
- **Sage Tint** (`#dde6da`): The active fold's paper body, result headers, tile image fields, and the intro crank.

### Neutral
- **Kraft Paper** (`#f4f0e7`): Page ground; warm, matte, and slightly yellowed.
- **Charcoal Ink** (`#2a2f28`): Primary text, primary buttons, borders on important folds, and the crank arm.
- **Ink Deep** (`#1f241e`): Primary button hover state.
- **Soft Ink** (`#5f695e`): Supporting copy and labels.
- **Faint Ink** (`#879184`): Placeholder text and inactive cues.
- **Fold Rule** (`#ccd4c8`): Hairlines, dividers, disabled outlines, and quiet borders.
- **Wash Paper** (`#f1e3dc`): Error background.
- **Wash Ink** (`#7d3f35`): Error text and error borders.

### Named Rules
**The One Active Fold Rule.** Sage is the moving part. It marks one active state at a time; never paint two competing folds sage in the same view.

**The Ink-and-Paper Rule.** Text is charcoal ink on paper or paper on ink. Do not set body copy on sage unless it is a short tab or result header at the established contrast.

## Typography

**Display Font:** IM Fell English SC (fallback Georgia, serif), self-hosted from `capstone/public/fonts/`. License in `OFL-IMFellEnglishSC.txt`.
**Body Font:** Source Sans 3 (fallback system-ui, sans-serif), self-hosted.
**Label/Mono Font:** IBM Plex Mono (fallback ui-monospace, monospace), self-hosted in 400 and 500.

**Character:** The display face is a rough-edged small-caps letterpress face, like a title pressed into a folded kit — warm and hand-cut without a poster shout. Source Sans 3 keeps explanations calm and readable. IBM Plex Mono turns metadata into measured marks rather than decoration.

### Hierarchy
- **Display** (400, `clamp(1.9rem, 4.2vw, 3.25rem)`, line-height `1.04`, tracking `-0.035em`): Two explicit hero lines; the second line is Deep Sage.
- **Headline** (400, `clamp(1.75rem, 2.5vw, 2.5rem)`, line-height `1.06`, tracking `-0.04em`): Section and panel titles, uppercase.
- **Title** (700, `17px`, line-height `1.22`): Part names on folded figures and result rows.
- **Body** (400, `clamp(1.05rem, 1.4vw, 1.2rem)`, line-height `1.58`, max `62ch`): Hero and section explanations.
- **Label** (500, `10px`, tracking `0.18em`, uppercase): Tabs, nav, chips, rules, result metadata, totals, and controls.

### Named Rules
**The Measured Label Rule.** Metadata is mono, uppercase, and tracked at `0.18em`. If a label needs a sentence, it belongs in body copy.

**The Hand-Cut Rule.** IM Fell English SC is reserved for display and headlines. It never carries body copy, prices inside dense rows, or form fields.

## Layout

The page uses a `1180px` maximum content width with a `24px` gutter (`16px` below `720px`). The hero is a two-column grid with a `clamp(48px, 7vw, 96px)` gap, collapsing to one column at `1024px`. The guided-build section pairs proof notes with the budget panel in a second two-column grid that also collapses at `1024px`.

Vertical rhythm is generous: hero padding is `clamp(56px, 8vw, 104px)` top and `clamp(64px, 9vw, 120px)` bottom; major sections use `clamp(76px, 10vw, 140px)`. Headings sit over their supporting copy with more space above than below. Panels use `34px` padding on desktop and `24px 20px` on small screens. The manual wizard has a left rail, a centered step panel with `min-height: 460px`, and a ruled footer for back action and running total.

At `720px`, nav links are hidden, the hero figure remains visible at `min-height: 460px`, chips and forms stack, result rows drop to two columns, and summary rows put labels on their own line. No horizontal scroll is introduced.

## Elevation & Depth

Depth is paper-on-paper, not floating glass. Surfaces are separated by hairline rules and soft cast shadows with a clear offset. The hero figure uses `0 18px 36px -24px rgba(42, 47, 40, 0.34)`; lifted panels use `0 28px 54px -28px rgba(42, 47, 40, 0.4)`. Small folds use tighter versions, such as `8px 11px 20px -14px rgba(42, 47, 40, 0.75)`.

### Shadow Vocabulary
- **Fold shadow** (`0 18px 36px -24px rgba(42, 47, 40, 0.34)`): Hero figure and primary folded panels.
- **Lift shadow** (`0 28px 54px -28px rgba(42, 47, 40, 0.4)`): Manual summary sheet and the most important result surface.
- **Small fold shadow** (`8px 11px 20px -14px rgba(42, 47, 40, 0.75)`): Individual paper folds, chips, part tiles, and crank disk.

### Named Rules
**The Cast Shadow Rule.** Every shadow has a downward offset and a soft blur. Zero-blur block shadows, colored glows, and glass highlights are outside this world.

## Shapes

Forms are rounded like cut and folded paper, not inflated like soft cards. The page width is `1180px`; hero and panel corners are `28px` and `26px`; fold panels use `16px` inner folds; preset rows use a `14px` ruled slot field; part folds use `14px 16px 16px 14px` with a cut left edge; buttons and donation fields are pill-shaped at `999px`. Focus rings are `2px` sage-deep with `3px` offset and a `5px` radius.

The signature geometry is the tab: a small `68px × 14px` face with `8px 8px 0 0` corners sits on top of each paper fold. The crank is a `88px` circle with a `34px` arm and a `12px` hub; it shrinks to `70px` on small screens. Ruled lines, slot marks, joint dots, and a faint 48px paper grid provide structure without boxes.

## Components

### Buttons
- **Shape:** Pill (`999px`) with `14px 24px` padding, `1px` transparent border, `14px` semi-bold Source Sans, and a tight `10px` icon/text gap.
- **Primary:** Charcoal Ink on Cut Sheet, with `0 14px 28px -18px rgba(42, 47, 40, 0.9)`. Hover moves to Ink Deep, deepens the shadow, and lifts `2px`.
- **Sage:** Sage Fold on Charcoal Ink with a Deep Sage border; hover changes to Sage Tint.
- **Quiet:** Transparent with Fold Rule border; hover brings in a Cut Sheet background and Deep Sage border.
- **Disabled:** `0.55` opacity, wait cursor, no transform.
- **Focus:** Sage-deep outline, `3px` offset.

### Preset Slots
- **Style:** A ruled `14px` field of four full-width rows; each row carries a small cut slot mark, mono uppercase intent label, short body note, and mono budget.
- **State:** The active row switches to Sage Tint with a sage-filled slot mark and Charcoal Ink text. Hover moves the row toward Cut Sheet before selection.

### Fold Panels
- **Corner Style:** `26px` rounded panel with a protruding `10px` tab at `-13px` top.
- **Background:** Cut Sheet with a Fold Rule hairline and fold shadow.
- **Internal Padding:** `34px` desktop; `24px 20px` below `720px`.
- **Tab:** Sage Tint face, mono uppercase label, Fold Rule border, rounded top corners.

### Inputs / Fields
- **Style:** Kraft Paper field with Fold Rule border, `16px` corners, `0 20px` padding, and an inset white highlight.
- **Budget field:** Mono `$` prefix in Deep Sage; numeric value at `1.4rem`, weight `700`, tracking `-0.03em`.
- **Focus:** Border shifts to Deep Sage; global focus ring still applies to keyboard focus.
- **Error:** Warm Paper field with Wash Ink text and a `1px` `#d6b8ae` border.

### Result Sheet
- **Corner Style:** `20px` with hidden overflow.
- **Header:** Sage Tint strip, mono uppercase labels, bottom hairline.
- **Rows:** `46px` icon well, part name and rationale, right-aligned price and vendor; `14px 18px` padding with hairline dividers.
- **Total:** Display price in IM Fell English SC; mono labels for sheet total and required supply.

### Part Folds
- **Style:** A horizontal cut-paper fold with `14px 16px 16px 14px` corners, `1px` Fold Rule border, tight cast shadow, and a `112px` Sage Tint icon field (`84px` on small screens).
- **Rail:** Each fold sits on a vertical hairline with a `11px` joint dot and a short connector; even folds indent `16px` (`8px` on small screens) so the choices read as a procession, not a grid.
- **Hover:** Lift `3px`, Deep Sage border, stronger cast shadow; the joint dot fills sage.
- **Content:** Mono metadata, `1rem` semi-bold name, mono price, and a Deep Sage "Choose →" action.

### Paper Figure
- **Style:** Ruled stage at `28px` corners, with three rotated paper folds, tab faces, and a crank disk.
- **Active fold:** Sage Tint body and Deep Sage border; other folds stay Cut Sheet.
- **Caption:** Mono ruled strip at the base, with "Turn to advance" and "Inspect before you commit".

### Navigation
- **Style:** Sticky top strip on Kraft Paper with `1px` Fold Rule bottom border and `74px` minimum height.
- **Type:** Brand in IM Fell English SC; links in mono uppercase at `11px`, tracked `0.18em`.
- **States:** Links shift from Soft Ink to Charcoal Ink on hover; the primary button stays visible on mobile while links are hidden.

## Do's and Don'ts

### Do:
- **Do** keep the kraft ground, cut-white folds, and one sage active fold as the page's material grammar.
- **Do** use tabs, ruled lines, crank circles, and folded caption strips instead of generic card chrome.
- **Do** set metadata in IBM Plex Mono, uppercase, at `10px` with `0.18em` tracking.
- **Do** use soft offset cast shadows with a downward direction.
- **Do** keep controls explicit and code-backed: "Build from a budget", "Build by hand", "Checks pass".
- **Do** preserve the single fold-open reveal and honor `prefers-reduced-motion`.

### Don't:
- **Don't** call the mechanism AI, curated, or a recommendation engine; it is rules and scoring.
- **Don't** add gradients, glass panels, neon glows, or hard zero-blur offset shadows.
- **Don't** use a kicker or eyebrow above a heading; the heading carries the weight.
- **Don't** use emoji or mixed icon libraries; keep drawn, consistent-stroke icons.
- **Don't** invent stats, testimonials, benchmarks, or authority badges.
- **Don't** let sage lose its meaning by spreading it across several competing active states.
