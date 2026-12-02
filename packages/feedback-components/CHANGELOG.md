# Changelog

## [3.0.2] - 2026-12-02

- Display model name and version
- Add model links and description tooltips

## [3.0.1] - 2026-11-12

- Relationship editing mode

## [3.0.0] - 2026-11-9

- Replaced tree/graph panel with a custom KG editor
- Multi-parented entities allowed

## [2.3.1] - 2026-09-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.3.0...@macrostrat/feedback-components-v2.3.1)

### Patch Changes

- Fix `autoSelect` being cleared on mount under React StrictMode. 2.3.0's "new
  input replaces the working tree" effect used a first-run ref flag, but
  StrictMode invokes an effect, cleans it up, and invokes it again on mount — so
  the second invocation replaced the tree and discarded the mount-time
  selection. The effect now compares the tree identity it last rendered, which
  is idempotent under double invocation.
  [0f5abd66](https://github.com/UW-Macrostrat/web-components/commit/0f5abd661d3729bdd7c861e0e2c1d2301d24e1ce)

## [2.3.0] - 2026-09-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.2.6...@macrostrat/feedback-components-v2.3.0)

### Minor Changes

- Feedback editor: a consistent interaction model across the paragraph, tree and
  graph views, and fixes for consumers outside the development database.
  [fa7cac95](https://github.com/UW-Macrostrat/web-components/commit/fa7cac95a544e9944bf69f91f1269e46d8781e8e)

  - **Explicit tagging.** Selecting text no longer creates an entity on
    `mouseup`. A small control appears under the selection to confirm ("Tag as
    _type_"), pick another type, or dismiss; Enter confirms, Escape dismisses.
    The old behavior is available with `autoCreateTags`.
  - **Merge entities.** Select two or more entities (cmd/ctrl-click or
    shift-click in any view) and press **M** or the "Merge N entities" button:
    the shallowest node survives with every span (`spans`) and child of the
    others, and takes a match if it had none. `treeToGraph` emits all spans as
    `txt_range`; input entities may carry `spans` too.
  - **Same gestures everywhere.** Click selects, cmd/ctrl toggles, shift extends
    a range, clicking the background (paragraph or graph) or Escape clears,
    Backspace/Delete removes — now in the graph view as well as the paragraph.
  - **Configurable match search.** `termsEndpoint` prop (default: the
    development `kg_macrostrat_terms` route) replaces the hard-coded
    `dev.macrostrat.org` URL.
  - **Stable panel size.** The tree/graph panel has a definite height
    (`panelHeight` prop or `--feedback-panel-height`), measured on an inner
    element, instead of growing on every measurement of its own padded box.
  - New input data replaces the working tree without remounting;
    `FeedbackComponentProps` and `EntityOutput` are exported; stray
    `console.log`s removed.

## [2.2.6] - 2026-08-26

- Match Tag logic fix

## [2.2.5] - 2026-07-26

- Better match logic

## [2.2.4] - 2026-07-26

- Support adding new types

## [2.2.3] - 2026-07-26

- Combine match and regular edit mode to one

## [2.2.2] - 2026-07-26

- Bug: macrostrat terms linked id

## [2.2.1] - 2026-07-14

- Prioritize terms id

## [2.2.0] - 2026-07-14

- Tree node links fixed

## [2.1.4] - 2026-06-28

- Supports macrostrat terms id

## [2.1.3] - 2026-05-20 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.1.2...@macrostrat/feedback-components-v2.1.3)

### Patch Changes

- Update blueprintjs dependencies
  [239c0292](https://github.com/UW-Macrostrat/web-components/commit/239c0292ce143f642cf05ec934f246798d89a54f)
- Updated dependencies
  [239c0292](https://github.com/UW-Macrostrat/web-components/commit/239c0292ce143f642cf05ec934f246798d89a54f)
- Updated dependencies
  [fb1c5ceb](https://github.com/UW-Macrostrat/web-components/commit/fb1c5ceb37c59aba5ee8dab1cca1d7a09b5b5fb3)
  - @macrostrat/data-components@1.1.10
  - @macrostrat/ui-components@5.0.10
  - @macrostrat/data-sheet@4.0.0

## [2.1.2] - 2026-05-19 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.1.1...@macrostrat/feedback-components-v2.1.2)

### Patch Changes

- Improved typescript type bundling across the board
  [75fe675c](https://github.com/UW-Macrostrat/web-components/commit/75fe675cdb93e79dd28291d8769c1a38d2eb21b0)
- Updated dependencies
  [75fe675c](https://github.com/UW-Macrostrat/web-components/commit/75fe675cdb93e79dd28291d8769c1a38d2eb21b0)
- Updated dependencies
  [3500ef98](https://github.com/UW-Macrostrat/web-components/commit/3500ef9884da7a5feee8e1d42a885531d5e2addf)
  - @macrostrat/data-components@1.1.9
  - @macrostrat/ui-components@5.0.9
  - @macrostrat/color-utils@1.2.2
  - @macrostrat/data-sheet@4.0.0

## [2.1.1] - 2026-05-08

- Supports global entity id

## [2.1.0] - 2026-04-29

- Fix matched links searching bugs
- Update stories with correct matched links

## [2.0.3] - 2026-04-05 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.0.2...@macrostrat/feedback-components-v2.0.3)

### Patch Changes

- Updated `@macrostrat/hyper` dependency
  [6e9a6654](https://github.com/UW-Macrostrat/web-components/commit/6e9a665456460b31c30316a2a13d41abed94c43a)
- Updated dependencies
  [4bd24d9f](https://github.com/UW-Macrostrat/web-components/commit/4bd24d9f65dacfdbbede3613921182858ec1e3d1)
- Updated dependencies
  [6e9a6654](https://github.com/UW-Macrostrat/web-components/commit/6e9a665456460b31c30316a2a13d41abed94c43a)
  - @macrostrat/data-sheet@3.0.4
  - @macrostrat/data-components@1.1.5
  - @macrostrat/ui-components@5.0.7

## [2.0.2] - 2026-04-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/feedback-components-v2.0.1...@macrostrat/feedback-components-v2.0.2)

### Patch Changes

- Updated [BlueprintJS](https://blueprintjs.com) dependencies to latest `6.x.x`
  series
  [fa23ec06](https://github.com/UW-Macrostrat/web-components/commit/fa23ec06a42fefa638f1b95bdb68473f2fc9615b)
- Updated dependencies
  [fa23ec06](https://github.com/UW-Macrostrat/web-components/commit/fa23ec06a42fefa638f1b95bdb68473f2fc9615b)
  - @macrostrat/data-components@1.1.4
  - @macrostrat/ui-components@5.0.6
  - @macrostrat/data-sheet@3.0.3

All notable changes to this project will be documented in this file. The format
is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1] - 2026-01-29

- Change layout of `package.json`

## [2.0.0] - 2026-01-26

- Update peer dependencies to React 18
- Update bundling process to `@macrostrat/web-components-bundler`
- Import of `@macrostrat/feedback-components/styles.css` is now required.

## [1.1.10] - 2025-11-28

- Upgrade `parcel` bundler

## [1.1.9] - 2025-08-13

- Allow no model (user feedback)

## [1.1.8] - 2025-07-30

- On load, have any nodes matching autoselect input automically selected
- View only bugs fixed

## [1.1.7] - 2025-07-25

- Can't select tree in view only mode
- View matches on hover in view only mode

## [1.1.6] - 2025-07-24

- Fix view and match glitches

## [1.1.5] - 2025-07-24

- Simplified match logic
- Added view only mode

## [1.1.4] - 2025-07-16

- Add and remove match feature added
- Match now featured on sidebox

## [1.1.3] - 2025-07-16

- Graph node clicking logic same as graph and tree
- "Show matches" switch to displayed matchs on tag hover

## [1.1.2] - 2025-07-10

- Increased the default line spacing in the paragraph text (made it configurable
  via a CSS variable)
- Added a toggle in the graph view to show labels for all nodes, and made nodes
  slightly bigger
- Unified selection interactions
- Updated tags in the "select list" on the right to have styling for
  selected/unselected states consistent with the rest of the interface
- Added "assistant panel" style entity types selector
- Added a border to selected tags in the paragraph area, similar to the list
  view
- Snapped tag selections to word boundaries

## [1.1.1] - 2025-07-01

- new text component, following same clicking rules as tree
- Entity panel updates
- Entity types are editable, deletable, and addable

## [1.1.0] - 2025-06-25

Major updates by David Sklar to improve usability

## [1.0.1] - 2025-02-15

Added a `node` target to bundle without imported CSS.

## [1.0.0] - 2025-02-14

First public release of the `@macrostrat/feedback-components` library, focused
on text feedback for Macrostrat unit information.
