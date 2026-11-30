---
name: wyodeb
description: One blameless incident postmortem, INC-2006, filed as a personal site
colors:
  paper: "#ffffff"
  ink: "#0e0f11"
  ink-2: "#585d65"
  rule: "#e2e4e7"
  rule-strong: "#0e0f11"
  sev: "#d1242c"
  mgmt: "#e39b00"
  eng: "#1c9a52"
  void: "#d6d9dd"
  paper-dark: "#0f1012"
  ink-dark: "#eceef1"
  ink-2-dark: "#9ca2aa"
  rule-dark: "#272a2f"
  rule-strong-dark: "#eceef1"
  sev-dark: "#ff5c61"
  mgmt-dark: "#f1b52e"
  eng-dark: "#3fcd7c"
  void-dark: "#33373d"
typography:
  display:
    fontFamily: "Martian Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "clamp(52px, 17vw, 186px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(30px, 4.6vw, 52px)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(28px, 3.6vw, 40px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title-ticket:
    fontFamily: "Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 4vw, 44px)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(20px, 2.6vw, 28px)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Schibsted Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Martian Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.02em"
  label-state:
    fontFamily: "Martian Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "34px"
  status-chip:
    textColor: "{colors.sev}"
    typography: "{typography.label-state}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  action-row:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "6px 20px 18px"
  meta-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 16px 16px"
  uptime-bar:
    backgroundColor: "{colors.void}"
    rounded: "{rounded.none}"
    height: "57px"
  docbar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "56px"
---

# Design System: wyodeb

## Overview

**Creative North Star: "The Postmortem"**

The whole site is one filed incident document. White ground, black ink, hairline tables and a strict field grammar: every block reads as a field of a blameless postmortem, labelled in Romanian with an English gloss beneath. The incident ID is the loudest object on the page, set in mono at poster scale, and everything under it is dense, tabular and quiet

Colour is reserved for status. Red marks severity and the live ongoing state, amber marks management years, green marks engineering years, and pale grey marks years with no data. Anything outside that semantic job stays ink or paper. Depth comes from rules and inversion (a solid ink row for the primary action) with square corners throughout

The dark scheme is a deliberate carry-over from the previous site and follows the system preference. It keeps the same roles with lifted status hues so the document reads identically at night

**Key Characteristics:**
- A document, read top to bottom: header, metadata table, uptime strip, then numbered sections
- Mono for IDs, timestamps, field labels and paths; grotesk for every sentence
- Status colour only where it carries meaning
- Hairline rules for structure, a heavier ink rule to open each section
- Square corners, flat surfaces, one animated moment

## Colors

A monochrome document palette with three status hues that only appear when they encode state

### Primary
- **Severity Red** (sev): the live "În curs" state chip and its square pulse, the current-year bar in the uptime strip, the "acum" timeline node, the focus outline and the text caret. Red means ongoing or severe and nothing else

### Secondary
- **Management Amber** (mgmt): uptime bars, legend keys and timeline nodes for the project-management years (2006 to 2010)
- **Engineering Green** (eng): uptime bars, legend keys and timeline nodes for the engineering years (2013 onward)

### Neutral
- **Document White** (paper): page ground, docbar ground, inverted text on ink rows and buttons
- **Report Ink** (ink): all primary text, the primary action row, the primary button, tooltips, selection highlight
- **Annotation Grey** (ink-2): field labels, glosses, captions, secondary copy, resting link underlines
- **Hairline** (rule): table cell borders, row dividers, toggle border at rest
- **Section Rule** (rule-strong): the heavier top rule that opens each section, the metadata table and the ticket list, plus the docbar underline and the timeline spine. Equals ink
- **No-Data Grey** (void): uptime bars and legend key for the years without data (2011 to 2012), default timeline node

Each neutral and status token has a `-dark` twin in the frontmatter, applied under `prefers-color-scheme: dark`. Print forces pure white and black while keeping status colours exact

### Named Rules
**The Status-Only Colour Rule.** Red, amber and green appear only to encode a state or a career phase, always paired with a text label, legend or tooltip. Decorative colour has no place in the document

**The One Inversion Rule.** A full ink block marks the primary action (the AI-1 row and the Open tenty.dev button). Inversion is spent on the destination and on transient tooltips only

## Typography

**Display Font:** Martian Mono Variable (with ui-monospace, Menlo)
**Body Font:** Schibsted Grotesk Variable (with Helvetica Neue, Arial)
**Label/Mono Font:** Martian Mono Variable

**Character:** A sturdy newsroom grotesk speaks every sentence while a wide technical mono stamps the record: IDs, timestamps, field names, file paths. All numerals are tabular

### Hierarchy
- **Display** (400, clamp 52 to 186px, 0.9): the incident ID only, set on one line across the full width with a slight negative indent for optical alignment
- **Headline** (750, clamp 30 to 52px, 1): the incident title, the person's name
- **Title** (700, clamp 28 to 40px, 1.08): section headings, balanced wrapping
- **Title, ticket** (750, clamp 32 to 44px, 1): action-item names inside the ticket list
- **Lead** (400, clamp 20 to 28px, 1.25): the summary field, held to 40ch. The action row uses the same scale at 650
- **Body** (400, 18px, 1.55; 17px under 480px): prose, held to 68ch. Contact links step up to 24px at 650
- **Label** (mono 400, 11px, 0.02em): field names (uppercase inside tables), section field names, glosses, captions, ticket IDs and states, tooltips, file paths
- **Label, state** (mono 500, 12px, 0.06em, uppercase): the status chip

### Named Rules
**The Mono Is Record Rule.** Mono is for IDs, timestamps, field labels and paths. Sentences, headings and links are always set in the grotesk

**The Loud ID Rule.** The incident ID outranks the name. Nothing else on a surface is set larger

## Layout

A single centred column (max 1120px) with fluid gutters (clamp 16 to 48px). Under the sticky 56px docbar, the incident header stacks ID, title row, metadata table and uptime strip. Every following section is a two-column field: a sticky margin column (minmax 150px, 1fr) holding the Romanian field name and English gloss, and a body column (3fr) holding the heading and content, separated by a 40px gap

Vertical rhythm runs on 8, 16, 24, 40 and 72px. Sections open with a section rule and carry 40px above and 72px below; tables use 14 to 20px cell padding. The metadata table is a three-column grid whose summary and action rows span full width

At 760px and below the docbar drops its breadcrumb, the metadata grid goes to two columns, sections collapse to one column and the field name moves under the heading as a single grey line joined by a middle dot. The uptime strip shortens to 44px. At 480px and below, factor rows and ticket rows stack

## Elevation & Depth

Flat. There are no shadows anywhere. Structure comes from rule weight (hairline for cells and rows, ink for section openings) and from full inversion: the action row, the primary button and the bar tooltips are solid ink with paper text. The sticky docbar separates itself with its ink underline alone

### Named Rules
**The Ruled Paper Rule.** Depth is drawn with lines and inversion. Surfaces never float

## Shapes

Every corner is square (0px), including buttons, the status chip, the toggle checkbox, legend keys, timeline nodes and uptime bars. Small status markers are solid squares (8 to 9px). The only diagonal in the system is the north-east arrow on outbound links, drawn in SVG with square line caps

## Components

### Buttons
- **Shape:** square (0px)
- **Primary:** solid ink with paper text, 15px at 600, 14px by 20px padding, trailing north-east arrow. Hover adds a paper underline offset 4px and nudges the arrow 2px up and right
- **Toggle (Recruiter mode):** transparent with a hairline border, 34px tall, 14px grotesk at 500, led by a 14px square checkbox drawn in ink. Pressed fills the box with ink and a paper tick; hover darkens the border to ink
- **Quiet link:** ink text at 600 with the standard underline and arrow, for secondary destinations

### Links
- Inherit ink colour with a 1px annotation-grey underline offset 4px. Hover thickens it to 2px in ink. Focus everywhere is a 2px severity-red outline offset 3px

### Status chip
- Hairline red border, red mono label in uppercase, led by an 8px solid red square. Reserved for live incident state

### Metadata table
- Ink top rule, hairline cell borders, field names in uppercase mono grey above grotesk values at 17px. The summary row spans full width at lead size. The final row is the inverted action row: dimmed paper label, then the action text at lead scale with the destination URL in mono pushed to the right

### Uptime strip (signature)
- One flat bar per year in a flex row (3px gaps, 57px tall), coloured by phase. Bars rise once on load from 12% height with a 28ms stagger (0.7s, cubic-bezier .16, 1, .3, 1). Each bar is focusable; hover and focus darken it and show an ink tooltip with the year and phase in mono. A mono caption holds the start year, a square-key legend and the current year

### Ticket list
- Ink top rule, hairline row dividers, a three-column row of mono ID, body and mono state. The ID and state sit in uppercase; the state reads in ink, the ID in grey

### Timeline
- A 1px ink spine with 9px square nodes coloured by phase, mono year in a 64px column, prose beside it

### Docbar
- Sticky paper bar with an ink underline: bold handle at 13px, mono breadcrumb ending in the revision stamp, then the toggle. Toggling Recruiter mode reissues the stamp with a single half-second ink flash

## Do's and Don'ts

### Do:
- **Do** open every section with an ink rule and a Romanian field name with its English gloss in the margin
- **Do** keep colour to the four status roles (sev, mgmt, eng, void) and pair each with a label, legend or tooltip
- **Do** set IDs, timestamps, field names and paths in Martian Mono at 11 to 13px with tabular numerals
- **Do** mark the single primary destination with an ink inversion
- **Do** keep every corner at 0px and every surface flat
- **Do** respect reduced motion by stopping the bar rise and the reissue flash

### Don't:
- **Don't** add shadows, rounded corners or floating cards
- **Don't** introduce a new hue for decoration or branding
- **Don't** set sentences or headings in mono
- **Don't** animate anything beyond the uptime rise, the revision reissue and the arrow nudge
- **Don't** set anything larger than the incident ID
