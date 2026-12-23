# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only
- No frameworks
- No build step: the files in this repository are what the browser loads

## Project Structure

Update this list as files are added.

- `CLAUDE.md`: this file, at the top level
- `index.html`: the homepage, with one card per tool
- `tools/<tool-name>/index.html`: each tool's own page
- `tools/position-size/`: the position size calculator; its calculation is in `calculator.js`
- `css/style.css`: styling shared by every page; both themes' colours are at the top
- `fonts/`: the two fonts, Lexend and Atkinson Hyperlegible, with their licences
- `js/theme.js`: the light/dark theme switch shared by every page

## Key Requirements

1. Every page must be responsive and work on desktop, tablet and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Feature Plan

A web portal where beginners in stock options trading try out small web tools.

### Portal structure

- **Homepage** (`index.html`): a short welcome and one card per tool.
- **Opening a tool:** clicking a card opens that tool's own page.
- **Getting back:** every tool page has a "Back to all tools" link at the top.
- **Adding a tool later:** give it its own folder, `tools/<tool-name>/`, and add a card to the homepage.

### Phase 1: portal + first tool

- [x] **Done:** the portal, meaning the homepage, the light/dark theme switch, and opening and closing a tool.
- [x] **Done:** the first tool, the **position size calculator**.
- [x] **Done:** the visual design, "Study card": cobalt blue panels, yellow highlights and rounded corners. New pages reuse its colours and fonts from `css/style.css`.

About the position size calculator:

- **In:** account size, the percentage the visitor is willing to lose, and the option's premium (its price per share).
- **Out:** how many contracts they can buy, and the total money at risk.
- **Method:** risk limit = account size × percentage. One contract costs premium × 100 shares. Divide the limit by that cost and round down.
- Covers buying options only, and treats the full premium as the possible loss.
- Explain every trading term in plain language, and state that the tool is educational, not financial advice.

### Phase 2: more tools

- Add one tool at a time. Which ones is not decided yet: ask first.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
