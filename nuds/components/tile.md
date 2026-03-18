# Tile

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 20922:9575](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20922-9575)

Selectable or actionable tile item. Used in carousel and grid layouts for navigation or selection.

---

## Overview

Two sub-components: **Tile** (x=0, 4811px) and **Tiles Engineering Handoff** (x=1426, 3970px). Tile Item base size 159.5×104px. V2→V3 token changes apply.

---

## Specs

| Property | Value |
|----------|-------|
| Tile Item | 159.5×104px |
| Carousel layout | 375×116px |
| Grid layout | 375×228px |

---

## Layouts

| Layout | Size | Usage |
|--------|------|-------|
| Carousel | 375×116px | Horizontal scroll of tiles |
| Grid | 375×228px | 2-column grid of tiles |

---

## V2 → V3 Token Changes

Token updates for dimensions, padding, and gap. See Figma for full token mapping.

---

## Tokens

| Category | Properties |
|----------|------------|
| Dimensions | Tile item size, layout widths |
| Padding | Internal spacing |
| Gap | Spacing between tiles |

---

## Accessibility

### States

| State | Description |
|-------|-------------|
| Actionable Enabled | Focusable, announces action |
| Actionable Disabled | Focusable, announces disabled |
| Selectable | Focusable, announces selection state |

### Screen Reader

- Leading icon excluded from screen reader announcement.
- Full specs per state in Figma.

### Text Scaling

Text scaling at 4 levels. Item height expands from 138px to 186px at maximum scale.

| Scale | Item Height |
|-------|-------------|
| 100% | 138px (default) |
| 130% | Expanded |
| 150% | Expanded |
| 200% | 186px |
