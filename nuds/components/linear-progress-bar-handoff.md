# Linear Progress Bar

> **Library**: Core (v3) · **Status**: Ready for dev · **Type string**: `linearProgressBar` · **Figma**: [Page 9012:907](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=9012-907)

A graphical representation of progress over time. Typically used to show progress of ongoing processes.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`

---

## Overview

Linear Progress Bar already exists in NuDS v2 — migrating to v3 (Magic) with visual adjustments and new types.

Two variants:
- **Determinate** — fills the bar from start to end
- **Stepped** — each segment fills until all steps complete

---

## Properties

### Determinate

Fills from start to end. Existing behaviors unchanged.

### Stepped

| Property | Description |
|----------|-------------|
| Status | 3 states: Incomplete, Complete, Error |
| Number of Steps | Min: 2, Max: unlimited |

---

## Structure / Tokens

### Dimensions — Determinate

| Variant | Width | Height |
|---------|-------|--------|
| Standard | Fill | **6px** |
| Compact | Fill | **2px** |

### Dimensions — Stepped

| Variant | Width | Height |
|---------|-------|--------|
| Standard | Fill | **6px** |
| Step width | Fill (evenly distributed) | — |

### Border Radius

| Variant | Token |
|---------|-------|
| Compact | `border.radius.geometry.jumbo` |
| Default | `border.radius.geometry.medium` |

### Spacing — Stepped

Gap between steps: `spacing.x1` (4px)

### Colors

Determinate and Stepped have distinct color token sets (visible in Figma token annotations).

---

## Accessibility

### Screen Reader — Determinate

Announced as a progress bar. Focusable.

### Screen Reader — Stepped

Announced with step count. Localized strings:

| Locale | String |
|--------|--------|
| PT-BR | "Passo {X} de {totalSteps}. Status: {Em}" |
| ES | "Paso {X} de {totalSteps}. Estado: {En}" |
| EN | "Step {X} of {totalSteps}. Status: {Of}" |
| And others | per locale |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Linear Progress Bar | `NudsLinearProgressBar` |
| Type string | `linearProgressBar` | `linearProgressBar` in `COMPONENT_REGISTRY` |
