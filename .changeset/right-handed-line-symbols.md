---
"@macrostrat/map-styles": minor
---

Draw thrust teeth and normal-fault ticks on the right of a line

That is the right of the direction the line was digitized in, as in GeMS and the
National Geologic Synthesis.

- Macrostrat's styles draw them only on lines that tiles mark as `oriented`. The
  list of reversed sources is removed.
- `GeologyStyler` and `createLineSymbolLayers` also draw them on the right; they
  used to draw them on the left.
- `symbolLayerPaintProperties` no longer takes `reverse`; use `rotate`.
