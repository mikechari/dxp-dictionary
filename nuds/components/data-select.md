# Data Select

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 20562:1403](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20562-1403)

A horizontal row of selectable date/number items. Used for picking dates, months, or numeric values from a compact inline selector.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`
> **Folder**: `nu_design_system/v3/<core><first_level>/<components><templates>/<component_name><template_name>`

---

## Overview

This is a style update resulting from the new visual standard of Interaction for **actionable**, **selectable**, and **static** elements.

It affected the **Unselected** variant of the item inside the Data Select.

---

## Specs

| Property | Value |
|----------|-------|
| Component width | 272px (5 items visible) |
| Component height | 48px |
| Item size | ~48px per item |
| Layout | horizontal row |

---

## V2 → V3 Token Changes

| # | Property | V2 (Before) | V3 (After) |
|---|----------|-------------|------------|
| 1 | **Border size** | 2px | **1px** |
| 2 | **Border color** | `color.border.on.subtle` | `color.border.default` |

> **Note for Engineering**: Elevation tokens do not exist yet. For now, code without shadows.

---

## Accessibility

### Screen Readers

Each item in the Data Select is individually focusable. Screen reader specs:

| Element | Role | Label | State | Notes |
|---------|------|-------|-------|-------|
| Container | group | — | — | Groups all items |
| Selected item | button | "04, Seleção" | `selected` | Announced as selected |
| Unselected item | button | "04, Unselected. Double tap to select" | — | Action hint included |

**Localized Strings** (for "Seleção" / "Selection"):

| Locale | String |
|--------|--------|
| PT-BR | "Seleção" |
| ES | "Selección" |
| CA | "Selecció" |
| DE | "Auswahl" |
| FR | "Sélection" |
| IT | "Selezione" |

### Text Scaling

- Increases up to **150%**
- At ≥**130%**, each item expands to **52×52px**

| Scale | Item Size |
|-------|-----------|
| 100% | 48×48px (default) |
| 130% | 52×52px |
| 150% | 52×52px |

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Data Select widget | `NudsDatePicker` (closest match) |
| Type string | `datePicker` | `datePicker` in `COMPONENT_REGISTRY` |
| Category | Input | Input |
