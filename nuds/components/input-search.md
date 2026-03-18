# Input Search

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 21195:5756](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=21195-5756)

The search input field component with Enabled and Typing states. Part of the Interaction style update.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`

---

## Overview

Style update from the new Interaction visual standard for **actionable**, **selectable**, and **static** elements. Affected the **Enabled** and **Typing** states of the Input Search.

---

## Specs

| Property | Value |
|----------|-------|
| Width | 327px (in design) |
| Height | 48px |
| States | Enabled (placeholder), Typing (active input) |

---

## V2 → V3 Token Changes

### Enabled / Placeholder

| # | Property | V2 | V3 |
|---|----------|----|----|
| 1 | Background | `color.surface.subtle` | `color.surface.default` |
| 2 | Border | — | `color.border.default` |
| 3 | Label | `font.label.medium.strong` | `font.label.small.strong` |
| 4 | Icons size | — | `icon.size.medium` |

> **Note for Engineering**: Elevation tokens do not exist yet. For now, code in a way these tokens will be supported when we have.

### Typing

| # | Property | V2 | V3 |
|---|----------|----|----|
| 1 | Border | — | `color.border.default` |
| 2 | Label | `font.label.small.strong` |
| 3 | Icon color | `color.content.subtle` (double check) |
| 4 | Icons size leading | `icon.size.medium` (double check if 20x20 in V3) |
| 5 | Clear icon | `nuds_v2.close_sticker_v2024` |
| 6 | Loading indicator size | 24x24 → **20x20** |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Input Search widget | `NudsSearchBar` |
| Type string | `searchBar` | `searchBar` in `COMPONENT_REGISTRY` |
