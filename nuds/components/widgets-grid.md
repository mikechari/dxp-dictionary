# Widgets Grid

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 5850:11258](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5850-11258)

4×4 grid layout system for arranging widgets on the home screen. Defines cell units and supported widget sizes.

---

## Overview

The Widgets Grid provides a consistent layout system for Magic App home. Grid cells are 1×1 units; widgets can span multiple cells.

---

## Specs

| Property | Value |
|----------|-------|
| Grid layout | 4×4 |
| Cell size (1×1 unit) | 76.75×76.75px |
| Device frame | 375×812px |
| Layout start | y=140px |

---

## Supported Widget Sizes

| Size | Cells | Description |
|------|-------|-------------|
| 1×1 | 1 cell | Smallest widget |
| 2×1 | 2 cells horizontal | Half-width row |
| 2×2 | 4 cells | Square block |
| 4×1 | 4 cells horizontal | Full-width row |
| 4×2 | 8 cells | Full-width, 2 rows |
| 4×3 | 12 cells | Full-width, 3 rows |

---

## Structure

```
Device Frame (375×812px)
└── Grid (starts at y=140px)
    └── 4×4 cells @ 76.75×76.75px each
```

---

## Tokens

| Property | Value |
|----------|-------|
| Cell dimension | 76.75px |
| Grid columns | 4 |
| Grid rows | 4 |

---

## Accessibility

Grid layout does not affect individual widget accessibility. Each widget maintains its own focus order and semantics.
