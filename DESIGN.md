---
name: Diego Losada Cavestany
description: A personal site drawn as a transit line - each employer a coloured line, each role a stop that unfolds.
colors:
  paper: "#ffffff"
  wash: "#f0f3f7"
  ink: "#12161c"
  ink-2: "#48515f"
  rule: "#d5dae2"
  blue: "#0b57d0"
  red: "#d7372b"
  amber: "#f0a400"
  green: "#0e8a54"
  slate: "#6f7a8a"
  violet: "#6f3cc4"
  teal: "#00869b"
  pink: "#d0277f"
typography:
  display:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.75rem, 1.45rem + 4.6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.75rem, 1.9rem + 3vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  role:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.008em"
  lede:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.2
  small:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: "Sofia Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
rounded:
  radius: "0.375rem"
  focus: "3px"
  round: "50%"
spacing:
  rail: "0.75rem"
  when: "10.75rem"
  railcol: "3.75rem"
  markc: "2.05rem"
  measure: "72ch"
  wrap: "72rem"
components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.radius}"
    padding: "0.7rem 1.2rem"
  button-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
  button-quiet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.radius}"
    padding: "0.7rem 1.2rem"
  button-quiet-hover:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
  sign-plate:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.radius}"
    padding: "0.5rem 0.9rem 0.55rem"
  toggle-all:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.radius}"
    padding: "0.3rem 0.8rem"
  toggle-all-hover:
    backgroundColor: "{colors.wash}"
  roundel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.round}"
    size: "1.5rem"
  roundel-open:
    backgroundColor: "{colors.ink}"
  exhibit-mark:
    size: "6rem"
  fold-plate-hover:
    backgroundColor: "{colors.blue}"
  foot:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "1.5rem 0"
---

# Design System: Diego Losada Cavestany

Everything below describes what is in `assets/css/site.css` today. The colours, sizes and column widths are set once at the top of that file, in the block called "2. Tokens". Change a value there and every page follows.

## Overview

**Creative North Star: "The Line"**

The site is drawn like the strip map inside a train carriage. A career is a line you can ride: each employer is a thick coloured line, each role is a stop on it, and the visitor opens only the stops they care about. The ground is white, the ink is near-black, and the only strong colour on a page is the line itself.

Everything else is signage. Section headings are black sign plates hanging from a ruled ink line, buttons are enamel plates, the foot of every page is a black sign band, and the page that does not exist ends the line with a terminus bar. One typeface does all of it. Nothing floats, glows or casts a shadow; things are separated by rules and by space.

The site is not a developer-portfolio template: no dark hero, no greeting banner, no skill badges, no grid of equal project cards.

**Key Characteristics:**
- White ground, near-black ink, one saturated line colour per run of stops.
- One typeface, Sofia Sans, from regular text up to weight 800 for names and page titles.
- A thick rail (0.75rem) with white roundels ringed in ink; an open stop becomes a bullseye.
- A stop unfolds in place while the rail keeps running beside it.
- Flat throughout: rules and space separate things, never boxes or shadows.
- Works without JavaScript; the script only adds three conveniences on the resume.

## Colors

A white sheet, near-black ink, and a small set of saturated map colours that each mean one thing.

### Primary
- **Blue** (`--blue`, #0b57d0): the Meta line on the resume, and the site's one accent. As accent it is the home icon while you are on the home page, the underline under the current page in the navigation, the focus outline, the underline that appears when a link is hovered, the hover fill of the filled button, the text selection colour, and the rail on the home page and the 404 page.

### Secondary: resume lines (one per employer)
- **Red** (`--red`, #d7372b): JCEP.
- **Amber** (`--amber`, #f0a400): The Beerket.
- **Green** (`--green`, #0e8a54): education.
- **Slate** (`--slate`, #6f7a8a): earlier roles. This is also what a stop gets when it has no `data-line`.

### Tertiary: portfolio lines (one per kind of work)
- **Violet** (`--violet`, #6f3cc4): Built with AI.
- **Teal** (`--teal`, #00869b): Data Science.
- **Pink** (`--pink`, #d0277f): Project Management & Consulting.

### Neutral
- **Paper** (`--paper`, #ffffff): the ground of every page, the inside of a roundel, the outlined button.
- **Ink** (`--ink`, #12161c): all main text, the 2px rules, roundel rings, sign plates, the filled button, the foot band, the chevron, the dotted transfer rail.
- **Ink 2** (`--ink-2`, #48515f): secondary text only, such as places, the hint beside a heading, the contact links in the head, and "(in progress)" notes.
- **Rule** (`--rule`, #d5dae2): the 1px hairline between entries, the frame around portfolio pictures and icon boxes, the hover underline in the navigation.
- **Wash** (`--wash`, #f0f3f7): the hover fill on outlined controls (the outlined button and Expand all), and nothing else.

### Named Rules
**The One Owner Rule.** Every line colour has exactly one owner. On the resume the owner is an employer (blue Meta, red JCEP, amber The Beerket, green education, slate earlier roles). On the portfolio the owner is a kind of work (violet, teal, pink), and none of those three is shared with an employer. A new employer or a new kind of work gets a new colour; it never borrows one.

**The Blue Exception Rule.** Blue is the only line colour that also works as the site accent. No other line colour is used for links, buttons, focus or decoration.

**The Line Carries the Colour Rule.** Line colours appear only on the rail and on the small marks that belong to it: the dash in front of each bullet inside a stop, the underline on a role when its row is hovered, and the underline on a linked project name. They are never used for text or for filled areas.

## Typography

**Typeface:** Sofia Sans, self-hosted from `assets/fonts/` (two variable files, Latin and Latin Extended, SIL Open Font License), with `system-ui, -apple-system, "Segoe UI", sans-serif` as the fallback while it loads.

It is a signage-style sans: plain, slightly condensed, steady at heavy weights. Hierarchy comes from size and weight alone. There is no second typeface, no italic and no all-capitals labelling. Numerals are lining everywhere, and dates use tabular numerals so they line up in their column.

Weights in use: 400 (running text, which is the default because the stylesheet sets no weight on the body), 500 (organisation names, places, notes), 600 (dates, the subtitle under a page title), 700 (navigation, buttons, sign plates, subtitles, labels), 750 (role and project names, the bold lead-in of a bullet) and 800 (the name, page titles, the wordmark).

### Hierarchy
- **Display** (`--fs-display`, 800, 2.75rem growing to 5.25rem with the window, line-height 0.98, tracking -0.025em): the name on the home page and the heading on the 404 page. The sentence under the 404 heading is a lede.
- **Title** (`--fs-title`, 800, 2.75rem growing to 4.25rem, line-height 1, tracking -0.025em): "Resume" and "Portfolio".
- **Subtitle** (`--fs-subtitle`, 700, 1.5rem, line-height 1.3): the job title under the name. Under a page title the same line is set smaller (lede size, weight 600).
- **Role** (`--fs-role`, 750, 1.4375rem, line-height 1.2, tracking -0.008em): the role on a stop, a project name, a certification name.
- **Lede** (`--fs-lede`, 400, 1.1875rem, line-height 1.55, at most 62 characters wide on the home page): the summary on the home page.
- **Body** (`--fs-body`, 400, 1.125rem, line-height 1.5, at most 72 characters wide through `--measure`): all running text. Sign plates use this size at weight 700.
- **Button** (700, 1.0625rem, line-height 1.2): both button kinds. The place under the home subtitle is also 1.0625rem, at weight 500.
- **Small** (`--fs-small`, 1rem): contact links in the head and the hint beside a heading.
- **Control** (700, 0.9375rem): the Expand all button; on a phone, the dates above a role (weight 600).

### Named Rules
**The One Voice Rule.** Sofia Sans is the only typeface. If something needs to stand out, make it bigger or heavier.

## Layout

**The wrap.** Every page sits in one centred column, at most 72rem wide (`.wrap`), with side padding that grows from 1.25rem to 3rem with the window. The body is a vertical stack so the foot band always sits at the bottom of the window.

**The three columns.** The resume is built on one grid, set by three tokens:
- a date column, 10.75rem wide (`--when`), with dates right-aligned towards the rail;
- a rail column, 3.75rem wide (`--railcol`), with the 0.75rem rail (`--rail`) running down its centre;
- the content, which takes the rest, plus a 2.75rem column at the far right for the chevron.

Plain rows (skills, certifications, volunteering) and the summary paragraph use the same widths with no rail, so their text starts on the same vertical edge as the roles. Text is held to 72 characters (`--measure`).

**The home page.** The rail sits at the left edge in a 5rem column and runs from the head rule down to the foot. Text is on the left, the portrait on the right (13rem to 20rem wide).

**The portfolio.** There is no date column. Each project is a row with a picture column (22rem in every section, set by `--exhibit` on `.works`) and a text column, 2.25rem apart, to the right of the rail.

**Rhythm.** Sections are separated by a 2px ink rule and 3.5rem of space below their content. A folded portfolio section keeps only 1.5rem below its heading, so folded sections stack closely. Stops have 1.15rem of padding above and below; plain rows 0.85rem; project rows about 2rem. A 1px hairline separates neighbouring entries and starts at the content edge, never crossing the rail.

**Breakpoints.**
- **54rem and below:** the contact links in the head drop to their own row; the portrait shrinks to 11rem; each project row stacks, picture above text, with the picture at most 26rem wide.
- **46rem and below (phone):** the date column disappears (`--when` becomes 0), the rail column narrows to 2.5rem and the rail to 0.625rem, so the line runs down the left edge. Dates move above the role in smaller type and the place drops to its own line. Plain rows stack, label above text. The home page becomes one column with a small portrait (8.5rem) on top and a 2.75rem rail column. Type steps down: body and lede 1.0625rem, subtitle 1.3125rem, role 1.1875rem. Every role starts closed.
- **Print:** the head, buttons, the hint, chevrons and the foot are hidden; type is set in points (body 11pt, role 13pt); every role is open; colours print as shown; entries avoid breaking across pages.

## Elevation & Depth

The site is flat. There are no drop shadows, no visible gradients, no blur and no layers. Depth is replaced by three kinds of separation: the 2px ink rule (under the head, above each section), the 1px hairline between entries, and white space.

Two lines in the stylesheet use shadow or gradient syntax to draw a flat mark, and neither is an exception to this: the white ring inside an open roundel is drawn with an inset `box-shadow`, and the hairline above a project row is drawn with a one-colour `linear-gradient`.

**Shadow Vocabulary:** none.

### Named Rules
**The Flat Sign Rule.** If something needs to stand apart, rule it off or give it room. Never lift it.

## Shapes

- **Plates:** buttons, pictures, drawn diagrams, the portrait and the skip link share one small corner radius (0.375rem, `--radius`). A sign plate is square on top, where it meets the rule, and rounded only at the bottom.
- **Roundels:** perfect circles, white inside, with a heavy ink ring. Standard size 1.5rem with a 0.3rem ring. The transfer roundel is 1rem with a 0.2rem ring. The home page has a large one beside the name (2.25rem, 0.4rem ring) and a standard one beside the buttons.
- **The rail:** a square-ended bar, 0.75rem thick. On the first stop it begins at the roundel; on the last it ends at the roundel.
- **Rules:** 2px in ink for structure, 1px in the rule colour between entries, a 0.25rem underline for the current page.
- **Focus:** a 3px blue outline, 3px away from the element, with 3px corners. On the black foot band the outline is white.

## Components

### The stop (signature component)
One role on the resume. It is a native `<details class="stop">`, so it opens and closes with a click, a tap or the keyboard, with no script.
- **Closed row (the `<summary>`):** a four-column grid: dates (weight 600, tabular numerals, right-aligned), roundel, the role with the organisation and place beneath it, and a chevron at the far right.
- **Colour:** `data-line` on the stop picks the rail colour: `meta` blue, `jcep` red, `beerket` amber, `edu` green. Leave it out for slate.
- **Hover:** the roundel grows slightly (scale 1.18) and the role gets an underline in the line colour.
- **Open:** the roundel fills with ink and keeps a white inner ring (a bullseye), the chevron turns upside down, and the body appears under the role, indented to the content edge. The rail keeps running beside it for the full height.
- **Body:** usually a list (`.lines`) where each item starts with a short dash in the line colour and may begin with a bold lead-in. A list of dated one-liners uses `.dated` (year, then text). A plain paragraph also works.
- **Focus:** the blue outline around the whole row.

### The transfer stop
A year between employers (`<details class="stop stop--transfer">`). The rail becomes a thin dotted ink line (0.25rem), the roundel is small and the title is at body size in weight 700. It unfolds like a role, but to a short paragraph that explains the year, not to a list of achievements. For a year that needs no explanation, a plain `<div class="stop stop--transfer">` with `.stop__row` inside shows the same row without a chevron.

### Sign plate (section heading)
Each section (`.sec`) starts with a 2px ink rule across the full width. The heading is a black plate with white text (body size, weight 700) hanging directly from that rule: its top edge touches the rule and only its bottom corners are rounded. This is deliberate; do not add space between the rule and the plate. A short hint (`.sec__hint`) and the Expand all button can sit on the same row.

### The folding section
On the portfolio each section folds away. The section is `<section class="sec sec--fold">` holding a native `<details class="fold" open>`; its `<summary>` is the heading row: the sign plate, a count in the hint style ("3 projects") and, at the far right, the same chevron the stops use. Selecting anywhere on the row closes or opens the section; the chevron points down when closed and up when open. On hover the plate turns blue, as a filled button does. Keyboard focus draws the blue outline around the plate, not the whole row. Sections start open; take `open` off to start one closed. It works without JavaScript.

### Enamel plate buttons
- **Filled (`.btn`):** ink background, white text, 2px ink border, 0.375rem corners, padding 0.7rem by 1.2rem. Hover turns the fill and border blue. Used for the one main action in a group.
- **Outlined (`.btn--quiet`):** white background, ink text, the same border. Hover fills it with wash. Used for the other actions.
- A button may carry a small line icon (1rem) before its label. Groups of buttons (`.actions`) wrap with a 0.75rem gap.
- **Expand all (`.toggle-all`):** a smaller outlined plate (padding 0.3rem by 0.8rem, 0.9375rem type) pushed to the right end of the section head.

### The work row
One project on the portfolio (`<article class="work">` inside `<div class="works">`). A roundel on the rail, then a picture column (`.exhibit`) and a text column. `data-line` on `.works` picks the colour: `ai` violet, `ds` teal, `pm` pink. Pictures have a 1px hairline border and small corners. The picture column may hold, from top to bottom, an app icon and then a picture or a drawn diagram. The project name is at role size; when it is a link its underline is in the line colour. Labels inside the text ("Goal:", "Stack:") are weight 700, and the closing line (`.work__where`) is weight 700. The closing line says where the project lives: a link to its repository, or "Self-hosted" for a private one. It may be followed by links to a recording or a sample file, separated by a middle dot. A section with a single project shows the roundel without a rail.

### The app icon
A project that has its own icon shows it above its picture: an `<img class="exhibit__mark">` as the first thing in the `.exhibit`, 6rem wide, with no frame, 1rem above the picture. The icon keeps its own shape and colours. An icon that moves (Messor's walking ants) sits in a `<picture>` whose first `<source>` gives the still version to visitors who asked for less motion.

### The drawn diagram
Where a project has no screen to show (Messor), the picture is a diagram drawn as inline SVG (`<svg class="map">`) in the same 1px frame. It borrows the page's own parts: thick round-ended lines, white roundels with an ink ring, a larger roundel for the hub, names at weight 750 and one or two short lines beneath in ink 2. Because it is inline, the labels are set in Sofia Sans. Its line colours and the cream ground of the home region (`#F3E8D2`) come from the project's icon and are written on the shapes themselves, not in the stylesheet; they are not site colours, so the diagram reads as that project's picture. It carries a `<title>` and a `<desc>` that say in words what it shows.

### Recordings and sample files
A project may offer a short screen recording, or a sample of what it produces (Edictum has both). They are files in `assets/media/`, linked from the closing line and opened in a new tab. Nothing plays or loads on the page itself: there is no `<video>` element, no player and no autoplay. The project's still picture is the version for anyone who does not follow the link, including visitors who asked for less motion.
- The link text names the thing ("Screen recording", "Sample dossier"). A `.note` after it says what to expect before the click: the length and "no sound" for a recording, the file type for a document.
- A recording is silent, 30 to 45 seconds long, and shows one task from start to finish. It is an MP4 (H.264), no wider than 1280px, so it plays in every browser and stays small.
- Pictures, recordings and sample files of a private tool show demo data only: no real records, notes or host names. A short line in the note style, under the closing line, says so in plain words. The files say it too, because they can be opened without the page: a recording carries a label strip above the picture, and a sample document a line in its top margin.

### Plain rows
For content that is not on a line.
- **`.pairs`:** a label and its text side by side (label weight 700, in the width of the date and rail columns), with a hairline between rows. Used for skills and project lists.
- **`.item`:** a date, then a name and details, aligned to the same columns as the stops but with no rail. Used for certifications and volunteering.
- **`.indent`:** a single paragraph starting at the content edge.

### The head
The same on every page: a home icon at the left (a drawn house in the same stroke as the other icons, in a 2.75rem square so it is easy to tap; blue on the home page, ink elsewhere, with a wash fill on hover), the navigation and the contact links at the right, and a 2px ink rule beneath. The name is not in the head: it appears once per page, in the page's own heading or the line under it. The current page has a 0.25rem blue underline; other navigation links get a grey one on hover. Contact links are smaller and in ink 2.

### The foot
A full-width black band with white text: the contact links only, at the right (at the left on a phone).

### The home rail
On the home page a blue rail runs down the left from the head rule to the foot, with a large roundel beside the name and a standard one beside the buttons. On load the rail draws downwards and the roundels land after it.

### The terminus bar
On the 404 page the rail stops level with the heading and ends in a short ink bar across it (2.75rem by 0.75rem) instead of a roundel. There is no roundel beside the buttons.

### Behaviour
- **Unfolding:** in browsers that support `interpolate-size`, a stop or a folding section opens and closes with a 0.45s height animation and a short fade. In other browsers it opens instantly. Both work without JavaScript.
- **Starting state:** in the HTML every role is closed. On a wide screen the script opens the role marked `data-open-wide`. At 46rem and below it opens nothing, so the whole line of roles is visible first. Without JavaScript every role starts closed on any screen.
- **Expand all / Collapse all:** the button is hidden in the HTML and shown by the script. It opens every role in its section, or closes them all if they are all open, and changes its label to match.
- **Print:** the script opens every role and every folded section before printing, and the print styles also force the content visible.
- **Reduced motion:** when the visitor's system asks for less motion, every animation and transition is switched off, and the Messor icon is shown still.
- **Easing:** one curve for all movement (`--ease`), fast at the start and slowing to a stop.

## Do's and Don'ts

### Do:
- **Do** change colours, sizes and column widths in the token block at the top of `site.css`, not inside individual rules.
- **Do** give every new employer or kind of work its own colour, added as a new token and a new `data-line` value.
- **Do** add a role by copying a whole `<details class="stop">` block, and a project by copying a whole `<article class="work">` block.
- **Do** keep the sign plate touching its 2px rule.
- **Do** use one filled button per group for the main action and outlined buttons for the rest.
- **Do** keep text to the 72-character measure and aligned to the content edge of the grid.
- **Do** keep stops as native `<details>` elements so they work without JavaScript, and mark at most one role per page with `data-open-wide`.
- **Do** give an app icon the class `exhibit__mark` so it is shown at its own size above the picture, not stretched to fill the picture column.
- **Do** keep the count beside a folding section's heading in step with the number of projects in it.
- **Do** give a moving image a still version for visitors who asked for less motion.
- **Do** link a screen recording or a sample file from the project's closing line, and say its length or file type beside the link.

### Don't:
- **Don't** add a second typeface, italics or all-capitals labels.
- **Don't** add drop shadows, visible gradients, blur or glow.
- **Don't** put content in cards or boxes; separate entries with a hairline and space.
- **Don't** reuse an employer's colour for anything else, and don't give a portfolio line an employer's colour. Blue as the site accent is the one exception.
- **Don't** use a line colour for text or for a filled area.
- **Don't** use wash for anything but a hover fill: not as a page, section or panel background.
- **Don't** open several roles by default, and don't open any by default on a phone.
- **Don't** give a transfer stop a thick coloured rail, a full-size roundel or a bullet list: it is a year between employers, not a role.
- **Don't** add small label lines above headings; the sign plate is the only section label.
- **Don't** put a video player on a page or play anything by itself; a recording is a link.
- **Don't** show real data from a private tool in a picture, a recording or a sample file.
