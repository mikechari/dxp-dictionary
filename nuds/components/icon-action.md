# Icon Action

> **Library**: Core (v3) · **Type string**: `iconAction` · **File**: `NudsIconAction.tsx` · **Figma**: [Page 4486:17850](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4486-17850)

An icon with optional label, used for actions in headers, toolbars, and action rows. Provides a 48×48px touch target.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`

---

## Sub-components

| # | Frame | Position | Description |
|---|-------|----------|-------------|
| 1 | `4486:17851` "Icon Action" | x=0 | Main handoff — overview + changes from NuDS v2 |
| 2 | `22256:84094` "Icon Action – Updates" | x=1409 | Icon Action Notification building block |
| 3 | `23579:3314` "Icon Action – Updates" | x=2729 | Updated Notification properties |
| 4 | `23579:11491` "List Row Selectable – Leading" | x=-234 | Leading building block for selectable list rows |

---

## Overview

The Icon Action variants are:
1. Default
2. Full Blend — check how an entity that is full blend works in the code

Icon Action already exists in NuDS. For compatibility with Magic, the necessary changes are:
- Change the default values to use the icon size token: `icon.size.medium`

---

## Specs

| Property | Value |
|----------|-------|
| Container width | 48px min |
| Touch target | 48×48px |
| Icon size | `icon.size.medium` (20px) |
| Label font | 12px, weight 400, line-height 1.3 |
| Label color | `#1F002F` |
| Primary icon color | `#652590` |
| Secondary icon color | `#1F002F99` |

---

## Changes from NuDS v2

- Default icon size now uses token `icon.size.medium` instead of hardcoded value

---

## Icon Action Notification (Building Block)

Adds a Notification component to the Icon Action. The Notification component should be available for configuration: Type, On Color, Boolean.

| Config | Options |
|--------|---------|
| Type | configurable |
| On Color | configurable |
| Boolean | false (default) / true |

### Notification — Dotted

Position: TBD in handoff.

### Notification — Properties (Updated)

The Notification property should be available for configuration: Type, On Color, Boolean.

| Property | Default |
|----------|---------|
| False | no notification (default) |
| True | notification visible |

---

## List Row Selectable — Leading (Building Block)

The leading slot for Actionable, Read-Only, Selectable & Transaction List Row.

| Variant | Description |
|---------|-------------|
| Avatar (Small) | 32×32px avatar in leading position |
| Radio Button | Radio selection control |
| Checkbox | Checkbox selection control |

### Counter

Supports a counter element in the leading slot.

---

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `icon` | `string` | Icon name |
| `label` | `string` | Optional text below icon |
| `variant` | `primary` \| `secondary` | Color variant |
| `notification` | `boolean` | Show notification indicator |
| `notificationType` | `string` | Notification configuration |
| `onColor` | `boolean` | On-color mode |
