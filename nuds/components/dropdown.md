# Dropdown

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 5872:6935](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5872-6935)

An atomic selectable component used in the Top Bar (Default) and available standalone. Visually similar to Filter Chip but exposed as a separate component.

---

## Overview

The Dropdown's structure is similar to that of the Filter Chip. We can use the Filter Chip as a base for building the Dropdown, but it must be exposed as a separate component.

| State | Description |
|-------|-------------|
| **Closed** | Shows label + `expand_more` icon |
| **Open** | Shows label + `expand_less` icon |

---

## Anatomy

| Element | Description |
|---------|-------------|
| Container | Pill-shaped, hug content |
| Label | Text with configurable content |
| Trailing icon | `expand_more` (closed) / `expand_less` (open) |

---

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Display text |

**Label defaults**: `font.label.small.strong`, `color.content.subtle`

---

## Behavior

### Open & Closed
- **Closed**: uses `expand_more` icon
- **Open**: uses `expand_less` icon

### Pressed
The `pressed_color_calculation` util should be used to calculate Pressed colors.

---

## Structure / Tokens

### Dimensions

| Property | Value |
|----------|-------|
| Width | Hug content |
| Min width | 40px |
| Max width | 312px (label truncates beyond) |
| Height (container) | **40px** |
| Touch area | **48px** (adjustable to 44px in space-limited contexts) |

### Dimensions / Icon

| Property | Value |
|----------|-------|
| Icon width | 20px |
| Icon height | 20px |

### Border Radius

`border.radius.geometry.jumbo` (fully rounded pill)

### Spacing

| Property | Token | Value |
|----------|-------|-------|
| Padding left | `spacing.x3` | 12px |
| Padding right | `spacing.x2` | 8px |
| Gap (label ↔ icon) | `spacing.half` | 2px |

### Shadow

The component must support the `shadow` prop.

### Colors

| Element | Token |
|---------|-------|
| Background | `color.surface.default` |
| Text color | `color.content.subtle` |
| Icon color | `color.content.subtle` |

### Theming

No specific definition. Semantic tokens ensure the component works in any theme and mode.

---

## Accessibility

Screen reader and text scaling specs are placeholder (lorem ipsum in handoff) — implementation should follow Filter Chip accessibility patterns.

---

## Examples

Closed and Open states shown side-by-side.

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Dropdown widget | — |
| Category | Input | Input |
