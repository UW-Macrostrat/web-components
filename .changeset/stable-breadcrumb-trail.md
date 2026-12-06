---
"@macrostrat/ui-components": patch
---

`PageHeader`: keep the breadcrumb trail's items stable across re-renders, so `OverflowList` stops restarting its collapse while the header measures (a render loop with long inline titles)
