# Filter Bar

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 20913:4037](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20913-4037)

A horizontal scrollable container for Filter Chips. Groups multiple filter options into a bar.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`

---

## Overview

Style update from the new Interaction visual standard for **actionable**, **selectable**, and **static** elements.

It affected only the **spacing** of the Filter Bar. Additionally, it should only inherit updates from the **Filter Chip** and **Button**.

---

## Specs

| Property | Value |
|----------|-------|
| Width | Full screen (375px in design) |
| Height | 72px |
| Layout | horizontal scroll |

---

## V2 → V3 Token Changes

| Property | V2 | V3 |
|----------|-------|-------|
| **Vertical padding** | `spacing.x6` | `spacing.x4` |

Other visual updates are inherited from Filter Chip and Button components.

---

## Accessibility

### Screen Readers

The Filter Bar is a focusable container. Each Filter Chip inside is individually focusable.

**Localized strings** for "Filtros":

| Locale | String |
|--------|--------|
| PT-BR | "Filtros" |
| ES | "Filtros" |
| EN | "Filters" |
| DE | "Filter" |
| FR | "Filtres" |
| IT | "Filtri" |

### Text Scaling

- Increases up to **190%**
- Filter Bar shown at 375×72px across 4 scale levels (100%, 130%, 150%, 190%)

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Filter Bar widget | — |
| Category | Input | Input |
