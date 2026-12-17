---
name: MovieMind
description: A midnight cinema programme with illustrated posters and ranked film listings.
colors:
  sky: "#5ab9fc"
  midnight: "#0a0d14"
  surface: "#131824"
  ink: "#e9edf3"
  detail: "#bbc6d8"
  border: "#344055"
typography:
  display:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(46px, 6.4vw, 92px)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "17px"
    lineHeight: 1.45
rounded:
  control: "12px"
  poster: "10px"
  thumbnail: "4px"
spacing:
  label: "8px"
  column: "14px"
  row: "20px"
components:
  button-primary:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.midnight}"
    height: "54px"
    rounded: "{rounded.control}"
    padding: "0 15px"
  select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
  time:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.detail}"
    rounded: "{rounded.control}"
  help:
    textColor: "{colors.ink}"
  edit:
    textColor: "{colors.sky}"
  result:
    textColor: "{colors.detail}"
    padding: "13px 0"
---
# Design System: MovieMind

## Overview

**Creative North Star: "Midnight cinema programme"**

A moonlit lake frames the centred finder. Sample picks and the dated Malaysia chart appear below.

When the viewer submits their choices, the same artwork becomes a set of small visual landmarks beside the film titles.

**Key Characteristics:**
- Sky blue controls on midnight
- Sky-blue chart ranks in italic type
- Compact ranked listings with a reason for each pick

## Colors

**The Sky Blue Rule.** Use sky blue for the main action, focus rings, field icons and match reasons. Keep supporting details pale blue-grey so the reason stands out.

## Typography

Funnel Display carries the finder headline, section headings (32px, 500) and film titles (20px, 600). Georgia italic marks chart ranks. Funnel Sans carries body copy, controls (18px) and labels (15px).

## Layout

A single finder bar (up to 974px) sits above the lake. At 760px and below the fields stack. Sample results open below the finder, followed by a separate Netflix Malaysia chart.

## Elevation & Depth

Flat surfaces rely on fine borders and tonal changes. The help dialog dims the page behind it. The primary button lifts 2px on hover.

## Shapes

The finder bar has a 26px radius, the primary action 18px and the dialog 16px.

## Components

- **Preferences** pair blue line icons with persistent labels. Thin dividers separate the controls. Keep the minute unit visible during edits and use native range validation.
- **Find movies** pairs a right arrow with a solid sky fill. It brightens on hover and scales to 98% on press. JavaScript enables submission once the finder is ready.
- **Help and edit** use text buttons. Help turns blue on hover. The underlined edit action brightens and returns focus to genre when pressed. Keyboard focus uses a 3px ring with 4px clearance.
- **Results** align two-digit ranks, 52px poster thumbnails and three lines of information. A thin top border separates entries. Empty results offer ways to broaden the search.

## Do's and Don'ts

### Do:
- **Do** keep the 240 × 348 poster proportions in the results.
- **Do** show the match reason directly below genre, mood and runtime.

### Don't:
- **Don't** hide the minute unit inside placeholder text.
- **Don't** add shadows to individual film rows.
