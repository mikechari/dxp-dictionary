# Profile Template

> **Library**: First Level · **Status**: Ready for dev · **Figma**: [Page 5872:5933](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5872-5933)

A modal sheet template composed of different components that is scalable and flexible enough to support the needs of all geographies, customer segments, and tiers.

---

## Overview

The Profile Template is a modal sheet presented as a Bottom Sheet containing:

1. **Tool bar**: Close button, Switch account and Settings entry points
2. **Credentials**: Avatar (XLarge 120px) and List Row Group components
3. **Functional**: List Row Group component
4. **2nd level relationship with Nu**: Widgets 2x2

---

## Components Used

| Component | Usage |
|-----------|-------|
| Bottom Sheet | Container template |
| Top Bar – Default | Navigation bar with close/settings |
| Icon Action | Action buttons in toolbar |
| Dropdown | Context switcher |
| Avatar (XLarge) | Profile photo (120×124px) |
| List Row Group | Credentials and functional sections |
| Widget 2x2 | 2nd level grid (2×2 layout with 165.5×165.5px items) |

---

## Variants

| Variant | Description |
|---------|-------------|
| **Default** | Standard profile with avatar and list sections |
| **Large** | Extended profile view |

---

## Structure / Tokens

### Dimensions

| Property | Value |
|----------|-------|
| Height | Fill (device screen − Status Bar 48pt) |
| Width | Fill (device screen) |

### Spacings

| Property | Token |
|----------|-------|
| Padding left | `spacing.x4` (16px) |
| Padding right | `spacing.x4` (16px) |
| Padding top | `spacing.x4` (16px) |
| Padding bottom | `spacing.x4` (16px) |
| Gap Avatar ↔ Content | `spacing.x6` (24px) |
| Gap inner Content | `spacing.x3` (12px) |

---

## Accessibility

### Screen Readers

Focus order for Default and Large variants:

| Order | Element | Notes |
|-------|---------|-------|
| 1 | Close button | Top-left toolbar |
| 2 | Switch account / Title area | Center toolbar |
| 3 | Settings button | Top-right toolbar |
| 4 | Avatar area | Profile image (decorative excluded, Icon Action focusable) |
| 5 | Credentials section | List Row Group |
| 6 | Functional section | List Row Group |
| 7 | Widgets grid | 2nd level content |

The Avatar image itself is excluded from screen reader focus (decorative). The Icon Action (camera/edit overlay) on the Avatar receives its own focus.

### Text Scaling

Content scales following default behavior of its elements.

---

## Examples

4 example configurations shown:
- Default profile with photo
- Default profile without photo (initials)
- Large profile variant
- Various tier configurations

### A11y QA Notes

Known issues from QA:
- Icons position in top bar may be off
- NuDS Avatar size should be 120px
- Missing 4px spacing between avatar and List
- List row icons should be 20px (not 24px)
- "Get support" list row should use regular size (not compact)

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Profile Template | — |
| Template | Bottom Sheet + Top Bar + Avatar + List Row Groups + Widgets |
| Category | Templates / First Level |
