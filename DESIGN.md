---
name: Diego Losada Cavestany
description: A personal site kept like an accounting ledger - dated lines, particulars, and amounts that add up.
colors:
  ledger-green: "#e3eddb"
  green-bar: "#d5e4cd"
  print-mat: "#f4f8ef"
  blue-black-ink: "#15223a"
  thin-ink: "#3a4960"
  entry-rule: "#86aba6"
  line-rule: "#b9d0c4"
  column-red: "#c7432e"
  red-ink: "#a52a18"
typography:
  display:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.6vw, 4rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum, lnum"
  amount:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    fontFeature: "tnum, lnum"
  total:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 700
    fontFeature: "tnum, lnum"
  onward:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.4vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  control:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  column-head:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    letterSpacing: "0.09em"
spacing:
  margin: "10.5rem"
  gutter: "2.75rem"
  amount: "8.5rem"
  measure: "38rem"
  row: "1.35rem"
  section: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.blue-black-ink}"
    textColor: "{colors.ledger-green}"
    rounded: "0"
    padding: "0.55rem 1.15rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.red-ink}"
    textColor: "{colors.print-mat}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.blue-black-ink}"
    rounded: "0"
    padding: "0.55rem 1.15rem"
    height: "2.75rem"
  button-quiet-hover:
    backgroundColor: "{colors.blue-black-ink}"
    textColor: "{colors.ledger-green}"
  exhibit:
    backgroundColor: "{colors.print-mat}"
    rounded: "0"
    padding: "0.4rem"
---

# Design System: Diego Losada Cavestany

## Overview

**Creative North Star: "The Ledger"**

The site is one sheet from an accounting ledger. A career in analytics, a CFO's books and a program manager's budgets are entered the way a bookkeeper would enter them: a date in the margin and the particulars beside it. The paper is the pale green that ledgers were printed on to rest the eyes, the writing is blue-black ink, and one red double rule runs down the page between the dates and the entries.

The design does very little on purpose. The record is the content, so the page stays flat, ruled and quiet. The only framed objects are pictures: the photograph and the project images, each in a thin ink border with a pale mat. It refuses the usual developer-portfolio page: a dark hero, a greeting, rows of skill badges, a grid of identical project cards.

The stylesheet is `assets/css/site.css`. Its section 2 holds every value named here as a CSS custom property (`--paper`, `--ink`, `--margin` and so on).

**Key Characteristics:**

- One light theme. Green paper, blue-black ink, red and blue-green rules.
- Two columns on every page: a right-aligned date margin and the entry beside it, split by the red double rule.
- Rules carry the structure. There are no cards, no panels and no rounded corners.
- Figures are set in tabular Clarendon numerals so they line up in a column.
- The site reads fully without JavaScript and without motion.

## Colors

A printed ledger's palette: one paper, one ink, two rule colours.

### Primary

- **Blue-Black Ink** (`#15223a`, `--ink`): all text, the double rule under the head and above the foot, the rules that open a section, the primary button, the border round an attached picture.
- **Thin Ink** (`#3a4960`, `--ink-soft`): the same ink written lighter, for dates, places, notes and the contact links in the head.

### Secondary

- **Column Red** (`#c7432e`, `--rule-red`): the vertical double rule, the rule in front of the amount column, link underlines, list markers. Decoration only: it never carries text.
- **Red Ink** (`#a52a18`, `--red-ink`): a darker red that is safe for text. Link hover, the focus outline, the primary button on hover.

### Neutral

- **Ledger Green** (`#e3eddb`, `--paper`): the ground of every page.
- **Green Bar** (`#d5e4cd`, `--paper-bar`): the shading on alternate rows of a table, as on green-bar paper.
- **Print Mat** (`#f4f8ef`, `--paper-lift`): the border area round a photograph or project picture.
- **Entry Rule** (`#86aba6`, `--rule`): horizontal rules between entries.
- **Line Rule** (`#b9d0c4`, `--rule-faint`): fainter rules between the lines inside one entry.

### Named Rules

**The No Red Figures Rule.** An amount is never set in red. In a ledger red means a loss, and every figure on this site is a gain.

**The Two Reds Rule.** Column Red is for rules and underlines only. Text that turns red (hover, focus) uses Red Ink, which passes AA contrast on both paper colours (5.9:1 and 5.4:1).

## Typography

**Display Font:** Besley (with Rockwell, Georgia, serif). A Clarendon: the slab-serif style that ledger headings, receipts and bank forms were printed in. It has true tabular figures.

**Body Font:** Libre Franklin (with Franklin Gothic Medium, Helvetica Neue, Arial). A plain American gothic of the same era, for everything that is read at length.

Both are variable fonts, hosted in `assets/fonts/` and loaded from `site.css`. Nothing is fetched from a font service.

### Hierarchy

- **Display** (650, `clamp(2.5rem, 1.6rem + 3.6vw, 4rem)`, line-height 1.04, tracking -0.022em): the `h1` of a page, including the name on the home page.
- **Headline** (650, 1.625rem, 1.2): `h2`, the name of a section, and the caption of the ledger table.
- **Title** (600, 1.25rem, 1.3): `h3`, an organisation, a degree or a project.
- **Role** (Libre Franklin 650, 1.0625rem): `h4`, a job title inside an organisation.
- **Body** (400, 1.0625rem, line-height 1.6): running text. Lines stop at 38rem (`--measure`), about 72 characters.
- **Label** (Besley 500, 0.9375rem, tabular lining figures, right-aligned): everything in the date margin.
- **Amount** (Besley 500, 1.25rem, tabular lining figures): the figures in the amount column.
- **Total** (Besley 700, 1.75rem, tabular lining figures): the figure a column adds up to. The largest number on the page, because it is the proof.
- **Onward** (Besley 600, `clamp(1.5rem, 1.2rem + 1.4vw, 2.125rem)`): the links on the last line of a page.
- **Control** (Libre Franklin 600, 1rem, line-height 1.2): button text.
- **Column head** (Libre Franklin 650, 0.75rem, uppercase, tracking 0.09em): the "Date / Description / Amount" header of the ledger table, and nowhere else.

### Named Rules

**The Figures In Besley Rule.** Dates and amounts are always Besley with `font-variant-numeric: tabular-nums lining-nums`. Libre Franklin has no tabular figures, so numbers that must align never use it.

## Layout

One sheet, at most 68rem wide, centred, with side padding of `clamp(0.875rem, 4vw, 2.5rem)`.

Every line on the sheet is a `.row`: a two-column grid of the date margin (`--margin`, 10.5rem) and the entry (the rest), with a gutter of 2.75rem (`--gutter`). The red double rule runs down the middle of the gutter for the full height of the page. A row has 1.35rem of space above and below and an Entry Rule underneath. A row that opens a section has 3.5rem above it and an ink rule underneath.

The home page adds a third column to its table: the amount column (`--amount`, 8.5rem), with its own red double rule in front.

Two breakpoints:

- **Below 54rem** the contact links drop to their own line under the name in the head, the photograph moves above the name, and portfolio pictures stack above their text.
- **Below 44rem** the date margin folds away. Dates sit above their entry, the red rule moves to the left edge of the sheet, and each table row becomes a small grid with the amount at the right. A margin label that belongs to a page heading (the place on the home page, the code on the 404 page) moves under the heading, so no small label ever sits above an `h1`.

The layout holds from 320px wide.

## Elevation & Depth

The sheet is flat. Structure comes from rules and from the green-bar shading. There are no shadows anywhere in the stylesheet, and pictures sit square to the columns.

### Named Rules

**The Flat Sheet Rule.** Nothing casts a shadow and nothing is tilted. A page that renders ink and rules should not imitate a physical object with CSS effects.

## Shapes

Square corners everywhere: no `border-radius` in the stylesheet. Rules are 1px (entries), 1.5px (the line above a total, button borders) or a 4px double rule (the head, the foot, the red column rule). A total is closed with two 1.5px lines 2px apart under the figure.

## Components

### Buttons

Squared blocks of ink, at least 2.75rem tall, padding 0.55rem by 1.15rem, text in Libre Franklin 600 at 1rem.

- **Primary** (`.btn`): ink background, paper text. Hover: Red Ink background. Pressed: moves down 1px.
- **Quiet** (`.btn .btn--quiet`): transparent with a 1.5px ink border. Hover: fills with ink.
- **Focus** (all controls and links): a 2px Red Ink outline, 3px away from the element.

One primary button per view. A download button carries a small down-arrow drawn in SVG (`.btn__icon`).

### Links

Ink text with a thin Column Red underline. Hover turns the text and underline Red Ink. A link that leaves the site has class `ext`, which adds a small diagonal arrow after it.

### Sheet head and foot

The head (`.head`) has the name at the left in Besley, then Resume and Portfolio, then the contact links in Thin Ink after a hairline. It is closed with a 4px double ink rule. The current page is underlined with a red double line (`aria-current="page"`). The foot (`.foot`) mirrors it, opened by the same double rule.

### Row and entry

`.row` with a `.when` (margin) and a `.what` (entry). Variants: `row--title` opens a page, `row--section` opens a section, `row--org` names an organisation above its roles. Inside an entry, `.lines` is a list where each item sits on its own faint ruled line; `.plain` is an ordinary list with red markers.

### Ledger table

Not on any page at present: it was taken off the home page so the introduction carries only the summary. The styles remain in the stylesheet. `table.book`: a caption in the Headline style, a small uppercase column head, rows shaded alternately with Green Bar, a right-aligned amount column behind its own red double rule, and a footer row whose figure is ruled off with a double line (`.total`). A sign such as the `+` after a total has class `hang`, so it sits outside the column and the digits stay aligned. The table keeps its roles for screen readers when it reflows on small screens.

### Exhibit

`.exhibit` is a project picture: a 1px ink border and a 0.4rem Print Mat. The image is blended with `mix-blend-mode: multiply`, so the white of a chart or screenshot takes the tone of the mat instead of sitting on it as a bright rectangle. The home-page photograph (`.portrait`) uses the same frame. `.exhibit--mark` is for a logo or icon and keeps it small on the paper. A `.work` row puts the picture beside the text (5 parts to 6); `work--feature` gives a screenshot the full width with the text under it. When a wide screenshot cannot be read on a phone, a `<picture>` element serves a tighter capture below 44rem.

### Motion

One moment, on the home page only, and only when the visitor has not asked for reduced motion: the head rule draws across, the red rule draws down, the opening text and photograph settle in, and the double line under the total draws last. It takes under two seconds, uses `cubic-bezier(0.16, 1, 0.3, 1)`, and the page is complete without it. The other pages do not animate.

## Do's and Don'ts

### Do:

- **Do** put every new piece of content in a `.row`, with its date or a short label in `.when`.
- **Do** set dates and amounts in Besley with tabular figures.
- **Do** keep running text to the 38rem measure.
- **Do** separate things with a rule: Entry Rule between entries, Line Rule inside one, ink to open a section.
- **Do** use Red Ink (`#a52a18`) whenever red has to be read as text.
- **Do** give every image real `width` and `height` attributes and a factual `alt`.
- **Do** keep every figure on the site identical to the resume PDF.

### Don't:

- **Don't** set an amount in red.
- **Don't** add cards, panels, rounded corners, gradients, drop shadows or tilted elements.
- **Don't** add a dark theme. The paper is the design.
- **Don't** add a third typeface, or an icon font.
- **Don't** use Column Red (`#c7432e`) for text: it does not have enough contrast on the paper.
- **Don't** animate the resume or portfolio pages.
- **Don't** add skill badges, progress bars, a greeting headline or a grid of identical project cards.
