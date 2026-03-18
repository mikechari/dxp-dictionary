# Inline Actions

> **Library**: Core (v3) · **Status**: Ready for dev · **Type string**: `actionRow` · **Figma**: [Page 11982:36762](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=11982-36762)

A horizontal row of action buttons (icon + label) used in Widget 4xN and other contexts. The component is named "Inline Actions – v3" in the handoff.

---

## Overview

A row of Icon Action items arranged horizontally. Supports multiple sub-component frames visible in the Figma handoff including:
- Changes overview
- Properties (multiple variant groups)
- Behavior
- Structure / Tokens (dimensions, spacing, colors, theming, dark mode)
- Bottom Bar Modal
- Responsive layouts
- Accessibility

---

## Specs

| Property | Value |
|----------|-------|
| Layout | horizontal row |
| Item | Icon Action (48×48px touch target) |
| Icon size | `icon.size.medium` (20px) |
| Label | `font.label.xsmall.strong` (12px) |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Inline Actions / Action Row | `NudsActionRow` |
| Type string | `actionRow` | `actionRow` in `COMPONENT_REGISTRY` |
