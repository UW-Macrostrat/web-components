# Changelog

## [5.5.1] - 2026-12-06 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.5.0...@macrostrat/ui-components-v5.5.1)

### Patch Changes

- `PageHeader`: keep the breadcrumb trail's items stable across re-renders, so
  `OverflowList` stops restarting its collapse while the header measures (a
  render loop with long inline titles)
  [d2347564](https://github.com/UW-Macrostrat/web-components/commit/d2347564431aa882890c7ad6a199d2ac5a5306fb)

## [5.5.0] - 2026-10-07 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.4.0...@macrostrat/ui-components-v5.5.0)

### Minor Changes

- PageHeader: `titleAlignment` sets where the large title starts when there's a
  [3e7770fe](https://github.com/UW-Macrostrat/web-components/commit/3e7770fe5e373fcfa2f1a9442b89eefb19417e61)
  logo — `logo-end` (default, unchanged) past the logo, in line with the
  breadcrumbs' text, or `left` at the left edge, under the logo.

## [5.4.0] - 2026-10-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.3.0...@macrostrat/ui-components-v5.4.0)

### Minor Changes

- `PageHeader` takes `size: "small"`, a smaller bar, logo, trail and title for
  [cb6b71ba](https://github.com/UW-Macrostrat/web-components/commit/cb6b71ba9eb8eeaafa97f74311fb3dc62ee00616)
  tight spaces such as a map's context panel. The identifier's size is now a
  custom property — `--page-header-identifier-font-size` in the title row and
  `--page-header-inline-identifier-font-size` in the bar — so a brand can scale
  it with its title.

## [5.3.0] - 2026-10-01 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.2.0...@macrostrat/ui-components-v5.3.0)

### Minor Changes

- Add `PageHeader` (logo, breadcrumbs, title, identifier, actions) with
  expanded,
  [a068aa9](https://github.com/UW-Macrostrat/web-components/commit/a068aa9a60a8a3edb77f537ce1713b2c75219b57)
  compact and hybrid variants, optional sticky bar, and full or constrained
  width; opt-in folding of the actions into a "more" dropdown
  (`collapseActions`, `actionsMenu`); and `PageHeaderButton`, whose label
  collapses to its icon in a narrow header (renders as a link when given `href`)
- `PageHeader`: `prioritizeTitle` (default on; `false` restores fixed bar-width
  breakpoints) lets the inline title decide when secondary content gives way
  (action labels, then identifier, then folded actions) before it shortens or
  truncates. Crumbs now fold into "…" before the current title starts
  truncating.
  [6b83383](https://github.com/UW-Macrostrat/web-components/commit/6b833836a37cf0d19a66b5dfe346569203cfa020)
- Add progressive text shortening (`Shortener`, `shortenedForms`,
  [075ede5](https://github.com/UW-Macrostrat/web-components/commit/075ede5c37005832569f6db977f3bbd4d3591302)
  `composeShorteners`, `fittingFormIndex`, and standard `dropParenthetical`,
  `dropAfter`, `dropPrefix`, `dropSuffix` shorteners), and use it for
  `PageHeader`'s inline title via `shortTitle` (string, list or shortener) and
  `shortenTitle` (`never` | `narrow` | `always`). The expanded title now scales
  with the header's width (`--page-header-title-min-font-size`)
- Add `Toolbar`, a layout-only bar of controls for any page or content model:
  [dd274e3](https://github.com/UW-Macrostrat/web-components/commit/dd274e3045f7a973377e9a21bde189c1d51d776b)
  `placement` (`inline` | `sticky` | `floating` | `fixed`), `anchor`, `align`,
  `surface` (`plain` | `bordered` | `raised`), `density` (`expanded` | `compact`
  | `collapsed`, shared with its contents through `useToolbarDensity`) and
  `collapse` (`narrow` | `never`). Items keep their order, may be `pinned` or
  `grow` (a search field that shrinks in step as labels drop and items fold into
  a "more" popover by priority). Also `ToolbarButton` (`PageHeaderButton` is now
  an alias), `ToolbarDropdown` (a non-focus-trapping dropdown), `FilterTag` (the
  shared filter/sort/view-control tag) and `MenuFormItem`, and the
  `useIsomorphicLayoutEffect` helper.

## [5.2.0] - 2026-08-25 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.1.0...@macrostrat/ui-components-v5.2.0)

### Minor Changes

- `SizeAwareLabel` accepts a `remeasureKey` prop folded into its fit-measurement
  dependencies, so a consumer can force a re-fit (e.g. when an animation
  settles) without the label text changing.
  [0247a5a2](https://github.com/UW-Macrostrat/web-components/commit/0247a5a2e12062fdb5e586b4b5dca9c3c6490127)

## [5.1.0] - 2026-07-27 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.11...@macrostrat/ui-components-v5.1.0)

### Minor Changes

- Add useWarning component and a deprecation notice
  [155a855c](https://github.com/UW-Macrostrat/web-components/commit/155a855c2bf99d6f218735616724ab6f5a362590)

## [5.0.11] - 2026-06-30 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.10...@macrostrat/ui-components-v5.0.11)

### Patch Changes

- Fix dark mode button styles

## [5.0.10] - 2026-05-20 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.9...@macrostrat/ui-components-v5.0.10)

### Patch Changes

- Update blueprintjs dependencies
  [239c0292](https://github.com/UW-Macrostrat/web-components/commit/239c0292ce143f642cf05ec934f246798d89a54f)

## [5.0.9] - 2026-05-19 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.8...@macrostrat/ui-components-v5.0.9)

### Patch Changes

- Improved typescript type bundling across the board
  [75fe675c](https://github.com/UW-Macrostrat/web-components/commit/75fe675cdb93e79dd28291d8769c1a38d2eb21b0)
- Updates to internal typings
  [3500ef98](https://github.com/UW-Macrostrat/web-components/commit/3500ef9884da7a5feee8e1d42a885531d5e2addf)

## [5.0.8] - 2026-05-07 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.7...@macrostrat/ui-components-v5.0.8)

### Patch Changes

- Update @types/react
  [64d04951](https://github.com/UW-Macrostrat/web-components/commit/64d04951e8b63f05f9325a0e13817164d1813df7)

## [5.0.7] - 2026-04-05 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.6...@macrostrat/ui-components-v5.0.7)

### Patch Changes

- Updated `@macrostrat/hyper` dependency
  [6e9a6654](https://github.com/UW-Macrostrat/web-components/commit/6e9a665456460b31c30316a2a13d41abed94c43a)

## [5.0.6] - 2026-04-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/ui-components-v5.0.5...@macrostrat/ui-components-v5.0.6)

### Patch Changes

- Updated [BlueprintJS](https://blueprintjs.com) dependencies to latest `6.x.x`
  series
  [fa23ec06](https://github.com/UW-Macrostrat/web-components/commit/fa23ec06a42fefa638f1b95bdb68473f2fc9615b)

## [5.0.5] - 2026-02-06

Remove types that duplicate those already in `vite/client` package

## [5.0.4] - 2026-01-29

- Change layout of `package.json`
- Internalize some dependencies in build
- Create `ColorPicker2` based on component from `@macrostrat/data-sheet`

## [5.0.3] - 2026-01-28

Update handling of `@uiw/react-color` dependency

## [5.0.2] - 2026-01-28

More fixes for CommonJS dependency linking

## [5.0.1] - 2026-01-28

Fix CommonJS dependency linking issues (centered around `ui-box` dependency)

## [5.0.0] - 2026-01-26

- Change bundling process to use `@macrostrat/web-components-bundler`
- Update peer dependencies to React 18
- Require styles to be imported separately as
  `@macrostrat/ui-components/styles.css` or
  `@macrostrat/ui-components/dist/ui-components.css`

## [4.6.0] - 2026-01-20

- Modernized color picker component
- Remove last `findDOMNode` usage in `ConfinedImage` for React 19 compatibility

## [4.5.3] - 2025-12-13

Small update to formatting

## [4.5.2] - 2025-11-28

Make `SizeAwareLabel` a little more configurable

## [4.5.1] - 2025-11-02

Export `PatternFillSpec` type

## [4.5.0] - 2025-10-29

Allow `SizeAwareLabel` to be rotated

## [4.4.6] - 2025-08-13

onSearchChange for PostgRESTInfiniteScrollView

## [4.4.5] - 2025-08-12

Fix broken Pagination component

## [4.4.4] - 2025-07-18

For PostgRESTInfiniteScrollView

- Custom group panel component
- Filter threshold to hide data

## [4.4.3] - 2025-07-18

For PostgRESTInfiniteScrollView

- Multiselect disapears if only one searchColumn is inputted
- Handles grouping

## [4.4.0] - 2025-07-10

For PostgRESTInfiniteScrollView

- Custom multiselect labels

## [4.3.8] - 2025-07-09

For PostgRESTInfiniteScrollView

- Error handling for newKey
- Allow inputted searchColumns

## [4.3.7] - 2025-07-09

For PostgRESTInfiniteScrollView

- Even better state management
- Handle adding toggles to header

## [4.3.6] - 2025-07-09

For PostgRESTInfiniteScrollView

- Handle extra params and intitial items
- Better state management

## [4.3.5] - 2025-07-09

For PostgRESTInfiniteScrollView

- Fix import issue

## [4.3.4] - 2025-07-09

For PostgRESTInfiniteScrollView

- Fix export issue

## [4.3.3] - 2025-07-03

- PostgRESTInfiniteScrollView created handling filters and order

## [4.3.2] - 2025-07-03

- Fixed infinite loading issue on mount

## [4.3.1] - 2025-07-02

- Updated infinite scorlling to take `delay` as input param (default 100ms)
- Fixed duplicate data issue in Strict Mode

## [4.3.0] - 2025-06-25

Updated infinite scrolling

- LoadMoreTrigger that changes startingID, allowing for keyset pagination on
  next page
- Added InfiniteScrollContainer that allows for an infinite scrolling list using
  the LoadMoreTrigger, can be filterable

Fixed a bug in UI box model calculations

## [4.2.0] - 2025-04-09

- Updated `zustand` dependency
- Updated "dev tools" manager
- Improved typings for padding and margin management utilities
- Internal reorganization of hook functions
- Added `addQueryString` and `joinURL` query management utilities
- Added `useAsyncMemo` hook for cached async values

## [4.1.3] - 2025-02-20

- Improved styling for numeric sliders when disabled
- TODO: move numeric slider to `@macrostrat/form-components`

## [4.1.2] - 2025-02-16

Add body classes `light-mode` and `bp6-light` to `DarkModeProvider` when it is
explicitly disabled.

## [4.1.1] - 2025-02-15

- Add a `node` target to bundle without imported CSS. This is a stopgap measure
  until we can figure out how to handle CSS imports in a more general way.
- Move from `typescript` to `source` export in `package.json`

## [4.1.0] - 2025-02-14

- New compilation pipeline
- New storybook examples
- Improved Typescript coverage
- Added `SizeAwareLabel` component (originally from `@macrostrat/timescale`)
- Improved flexbox styling

## [4.0.7] - 2024-10-24

## [4.0.6] - 2024-10-24

## [4.0.5] - 2024-10-24

## [4.0.4] - 2024-10-24

Fix bad build instructions

## [4.0.3] - 2024-10-24

- Fix package specifiers
- Upgrade `@macrostrat/hyper` to version 3
- Upgrade `query-string` to version 9

## [4.0.2] - 2024-10-24

- Migrate from `@blueprintjs/datetime` to `@blueprintjs/datetime2` to allow
  official React 18 compatibility
- Allow `@macrostrat/hyper` version 3
- Update `query-string` to version 9
- Remove unused dependencies, which were mostly present due to speculation on
  future needs and desired functionality
  - `@mantine/core`
  - `@mantine/hooks`
  - `io-ts`
  - `fp-ts`
  - `core-js`
  - `date-fns`
  - `@emotion/react`
  - `@babel/polyfill`
- Create a "development panel" component for use in application debugging
- Remove `init.js` file, which was used to set up global state but is kind of
  outmoded.

## [4.0.1] - 2024-10-02

Bug fix: missing package specifier

## [4.0.0] - 2024-10-02

- Update BlueprintJS to version 5
- Remove unused script files
- Add an `applySystemDarkMode` function to `DarkModeProvider` to allow the user
  to apply the system's dark mode setting.
- Add a default validator for local storage items to prevent errors arising from
  malformed stored objects.
- Broke out position button handling somewhat
- Removed duplicate styles

## [3.2.2] - Unknown date

## [3.2.0] - Unknown date

## [3.1.0] - 2023-04-21

- Add a `followSystem` option to `DarkModeProvider` to allow the user to follow
  the system's dark mode setting.
- Add a `Box`, `FlexRow`, `FlexColumn`, and `Spacer` components to improve
  layout capabilities.

## [3.0.0] - August 2022

- Modernize compilation toolchain to use Parcel

## [2.0.0] - June 2022

- Switch to Sass for stylesheets
- Integrate with monorepo

## [1.0.4] - 12-01-2022

- Add box model helpers (for plotting) to this library.

## [1.0.0] - 23-09-2021

- Finally remove deprecated `APIView` component.
- Change `InfiniteScrollView` component to use `IntersectionObserver` APIs, in
  order to get rid of stale dependency `react-infinite-scroller`.
- Add a `useScrollMarkers` hook

## [0.7.0] - 20-09-2021

- **Breaking change**: Move `LinkCard` and other compents in `ext/router-links`
  to the new
  [ `@macrostrat/router-components`](https://github.com/UW-Macrostrat/router-components)
  module.
- Add a skeletal data provider that tracks multiple `useAPIResult` calls
- Added a default theme (Monokai) to `JSONView`
- Added a `ModalPanel` component
- Upgrade `@macrostrat/hyper` dependency

## [0.6.0] - 28-06-2021

- **Breaking change**: Move `LinkCard` and other components depending on
  `react-router-dom` to a separate `ext/router-links` section. This allows
  applications that don't use `react-router` to still use the bulk of the module
- Move Changelog to a separate file
- Upgrade delete button
- Added an `ErrorBoundary` component
- Allowed resetting `useStoredState` using a third parameter, as such:
  `const [state, setState, resetState] = useStoredState(id, initialState)`
- Can now reset dark mode state to default using a `Shift+click` on the
  `DarkModeButton`.

## [0.5.0] - 10-02-2021

- Move towards using Axios base types for API context. Allows more advanced
  abilities to control global request context through Axios's built-in methods.
  Additional configurability will be progressively added through the `0.5`
  series.

## [0.4.4] - 14-11-2020

- Small fixes to query string management
- Added ability for dark mode provider to set body classes. This can prevent
  blinding flashes in certain situations.

## [0.4.2] - 12-10-2020

- Added `SettingsProvider` and settings context for persistent settings
- Upgraded dark mode context to store values across page reloads (using local
  storage)

## [0.3.0] - 18-08-2020

- Merge query string management.
- Update to bundling strategy.
- Remove all typing errors
