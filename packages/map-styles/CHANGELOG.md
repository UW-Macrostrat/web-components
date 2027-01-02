# Changelog

## [2.3.0] - 2027-01-02 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.12...@macrostrat/map-styles-v2.3.0)

### Minor Changes

- Draw thrust teeth and normal-fault ticks on the right of a line
  [18427c82](https://github.com/UW-Macrostrat/web-components/commit/18427c820f356806663b1325417d1ce1eb4edeac)

  That is the right of the direction the line was digitized in, as in GeMS and
  the National Geologic Synthesis.

  - Macrostrat's styles draw them only on lines that tiles mark as `oriented`.
    The list of reversed sources is removed.
  - `GeologyStyler` and `createLineSymbolLayers` also draw them on the right;
    they used to draw them on the left.
  - `symbolLayerPaintProperties` no longer takes `reverse`; use `rotate`.

## [2.2.12] - 2026-12-06 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.11...@macrostrat/map-styles-v2.2.12)

### Patch Changes

- Updated dependencies
  [d2347564](https://github.com/UW-Macrostrat/web-components/commit/d2347564431aa882890c7ad6a199d2ac5a5306fb)
  - @macrostrat/ui-components@5.5.1

## [2.2.11] - 2026-11-30 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.10...@macrostrat/map-styles-v2.2.11)

### Patch Changes

- The `faults` line layer draws every fault at the same width. A fault with a
  [5ac64757](https://github.com/UW-Macrostrat/web-components/commit/5ac647574ca8d0d3eadb383c588f9fad778bc5e6)
  `name` was drawn twice as wide as one without; all now take the unnamed width.

## [2.2.10] - 2026-10-07 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.9...@macrostrat/map-styles-v2.2.10)

### Patch Changes

- Updated dependencies
  [3e7770fe](https://github.com/UW-Macrostrat/web-components/commit/3e7770fe5e373fcfa2f1a9442b89eefb19417e61)
  - @macrostrat/ui-components@5.5.0

## [2.2.9] - 2026-10-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.8...@macrostrat/map-styles-v2.2.9)

### Patch Changes

- Updated dependencies
  [cb6b71ba](https://github.com/UW-Macrostrat/web-components/commit/cb6b71ba9eb8eeaafa97f74311fb3dc62ee00616)
  - @macrostrat/ui-components@5.4.0

## [2.2.8] - 2026-10-01 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.7...@macrostrat/map-styles-v2.2.8)

### Patch Changes

- Updated dependencies
  [a068aa9](https://github.com/UW-Macrostrat/web-components/commit/a068aa9a60a8a3edb77f537ce1713b2c75219b57)
- Updated dependencies
  [6b83383](https://github.com/UW-Macrostrat/web-components/commit/6b833836a37cf0d19a66b5dfe346569203cfa020)
- Updated dependencies
  [075ede5](https://github.com/UW-Macrostrat/web-components/commit/075ede5c37005832569f6db977f3bbd4d3591302)
- Updated dependencies
  [dd274e3](https://github.com/UW-Macrostrat/web-components/commit/dd274e3045f7a973377e9a21bde189c1d51d776b)
  - @macrostrat/ui-components@5.3.0

## [2.2.7] - 2026-08-25 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.6...@macrostrat/map-styles-v2.2.7)

### Patch Changes

- Updated dependencies
  [0247a5a2](https://github.com/UW-Macrostrat/web-components/commit/0247a5a2e12062fdb5e586b4b5dca9c3c6490127)
  - @macrostrat/ui-components@5.2.0

## [2.2.6] - 2026-07-27 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.5...@macrostrat/map-styles-v2.2.6)

### Patch Changes

- Updated dependencies
  [155a855c](https://github.com/UW-Macrostrat/web-components/commit/155a855c2bf99d6f218735616724ab6f5a362590)
  - @macrostrat/ui-components@5.1.0

## [2.2.5] - 2026-06-30 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.4...@macrostrat/map-styles-v2.2.5)

### Patch Changes

- Updated dependencies
  - @macrostrat/ui-components@5.0.11

## [2.2.4] - 2026-05-22 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.3...@macrostrat/map-styles-v2.2.4)

### Patch Changes

- Made emphasized style more subtle

## [2.2.3] - 2026-05-20 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.2...@macrostrat/map-styles-v2.2.3)

### Patch Changes

- Updated dependencies
  [239c0292](https://github.com/UW-Macrostrat/web-components/commit/239c0292ce143f642cf05ec934f246798d89a54f)
  - @macrostrat/ui-components@5.0.10

## [2.2.2] - 2026-05-19 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.1...@macrostrat/map-styles-v2.2.2)

### Patch Changes

- Improved typescript type bundling across the board
  [75fe675c](https://github.com/UW-Macrostrat/web-components/commit/75fe675cdb93e79dd28291d8769c1a38d2eb21b0)
- Updated dependencies
  [75fe675c](https://github.com/UW-Macrostrat/web-components/commit/75fe675cdb93e79dd28291d8769c1a38d2eb21b0)
- Updated dependencies
  [3500ef98](https://github.com/UW-Macrostrat/web-components/commit/3500ef9884da7a5feee8e1d42a885531d5e2addf)
  - @macrostrat/ui-components@5.0.9
  - @macrostrat/color-utils@1.2.2

## [2.2.1] - 2026-05-07 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.2.0...@macrostrat/map-styles-v2.2.1)

### Patch Changes

- Updated dependencies
  [64d04951](https://github.com/UW-Macrostrat/web-components/commit/64d04951e8b63f05f9325a0e13817164d1813df7)
  - @macrostrat/ui-components@5.0.8

## [2.2.0] - 2026-04-10 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.1.2...@macrostrat/map-styles-v2.2.0)

- Added an 'emphasized' option to add grey borders to polygons at high zoom
  levels
  [492f5f2f](https://github.com/UW-Macrostrat/web-components/commit/492f5f2f861d4d64af2b9fc378a4878286e89208)
- Create a new story to showcase emphasized style
  [492f5f2f](https://github.com/UW-Macrostrat/web-components/commit/492f5f2f861d4d64af2b9fc378a4878286e89208)

## [2.1.2] - 2026-04-05 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.1.1...@macrostrat/map-styles-v2.1.2)

### Patch Changes

- Updated dependencies
  [6e9a6654](https://github.com/UW-Macrostrat/web-components/commit/6e9a665456460b31c30316a2a13d41abed94c43a)
  - @macrostrat/ui-components@5.0.7

## [2.1.1] - 2026-04-04 [_changes_](https://github.com/UW-Macrostrat/web-components/compare/@macrostrat/map-styles-v2.1.0...@macrostrat/map-styles-v2.1.1)

### Patch Changes

- Updated dependencies
  [fa23ec06](https://github.com/UW-Macrostrat/web-components/commit/fa23ec06a42fefa638f1b95bdb68473f2fc9615b)
  - @macrostrat/ui-components@5.0.6

All notable changes to this project will be documented in this file. The format
is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-02-06

- Add dependency on `maplibre-gl` to support unified type definitions
- Upgrade `mapbox-gl` dependency to v3
- Add new capabilities for FGDC pattern resolving
- Add `StyleFragment` and `StyleSpecifier` export types

## [2.0.1] - 2026-01-29

- Change layout of `package.json` and explicitly mark no side effects.

## [2.0.0] - 2026-01-26

- Removed import of `mapbox-gl/dist/mapbox-gl.css`, no styles bundled with
  library.
- Changed bundling of library to use `@macrostrat/web-components-bundler`.
- Updated peer dependencies to React 18.

## [1.2.4] - 2025-11-28

- Fix a NaN comparison bug in resolveFGDCImage

## [1.2.3] - 2025-11-02

- Added `setupStyleImageManager` function and associated utilities to manage
  style images
- Began adding more streamlined code for map symbol management
- Added utilities for loading SVG-based map symbols

## [1.2.2] - 2025-10-05

- Add `pointSymbolIndex` to allow custom loading of symbols by external code
- Add `sample_locality` and `fold_axis` symbols

## [1.2.1] - 2025-06-25

Small improvements to types and styles

## [1.2.0] - 2025-04-09

Add `buildCrossSectionLayers` function

## [1.1.2] - 2025-02-23

- Small update to types

## [1.1.1] - 2025-02-15

Added `files` specifier to `package.json` to ensure that all `dist` files are
included in the package.

## [1.1.0] - 2025-02-14

- Move some React-specific elements to the `@macrostrat/mapbox-react` package
- Improve typings
- First NPM release

## [1.0.3] - 2025-02-04

- Change name to `@macrostrat/map-styles` from `@macrostrat/mapbox-styles`

## [1.0.2] - 2024-10-24

- Update `axios` version
- Fix package specifiers
