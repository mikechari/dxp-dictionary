# Filter Chip

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 20913:2062](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20913-2062)

A compact selectable filter element used in Filter Bars. Supports two interaction modes: Option (toggle) and Dropdown (expand).

> **Namespace**: `nu-design-system.core.components.beta.v3.api`
> **Folder**: `nu_design_system/v3/<core><first_level>/<components><templates>/<component_name><template_name>`

---

## Overview

This is a style update resulting from the new visual standard of Interaction for **actionable**, **selectable**, and **static** elements.

It affected the **Unselected** variant of the Filter Chip.

---

## Specs

| Property | Value |
|----------|-------|
| Height | 48px |
| Width | Hug content (varies by label) |
| Instances shown | 97px (with dropdown icon), 83px (without) |

---

## V2 → V3 Token Changes

| # | Property | V2 (Before) | V3 (After) |
|---|----------|-------------|------------|
| 1 | **Border size** | 2px | **1px** |
| 2 | **Border color** | `color.border.on.subtle` | `color.border.default` |
| 3 | **Label** | `font.label.small.strong` | `font.label.xsmall.strong` |
| 4 | **Label and Icons color** | `color.content.subtle` | `color.content.default` |
| 5 | **Icons size leading** | — | `icon.size.medium` (20px) |
| 6 | **Icons size trailing** | — | `icon.size.medium` (16px) |

> **Note for Engineering**: Elevation tokens do not exist yet. For now, code without shadows.

---

## Interaction Modes

### Option

Toggle-style filter chip. Tapping selects/deselects.

| State | Screen Reader Announcement |
|-------|---------------------------|
| Selected | "{Label}. Label: {Label}. Role: button" |
| Unselected | same structure, not selected |

### Dropdown

Expandable filter chip with trailing chevron. Tapping opens a selection modal.

| State | Screen Reader Announcement |
|-------|---------------------------|
| Collapsed | "{Label}. Label: {Label}. Double tap to see options" |
| Expanded | same structure, options visible |

---

## Accessibility

### Screen Readers

Each Filter Chip is individually focusable. The leading icon is **excluded** from screen reader focus (decorative).

| Element | Focus | Notes |
|---------|-------|-------|
| Chip container | ✅ | Announced as button |
| Leading icon | ❌ excluded | Decorative |
| Label text | Part of container | Included in announcement |
| Trailing chevron | ❌ excluded | Action is on container |

### Screen Reader Strings

Filter Bar "Limpar filtro" (Clear filter) action included in reading flow.

### Text Scaling

- Increases up to **190%**
- Filter Bar instances shown at 375×72px across 4 scale levels (100%, 130%, 150%, 190%)
- Component height adapts with text scaling

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Filter Chip widget | — |
| Related | `NudsChip` | `chip` in `COMPONENT_REGISTRY` |
| Category | Input | Input |
