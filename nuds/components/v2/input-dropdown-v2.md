# Input Dropdown (V2)

> **Library**: Core (v2) · **Figma**: [Frame 92629:112168](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=92629-112168)

Dropdown selector that opens the **Input Modal / Selection List Template**. Displays selected value and dropdown arrow indicator. Used for picking a single option from a list. Frame dimensions 1920×3536px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3536px |
| Node ID | 92629:112168 |

**V3 handoff exists** — migrate to the latest Input Dropdown / Selection List when updating flows.

## Usage

- Country or region picker
- Account selector
- Category or filter selection
- Any single-choice from a list

## Variants

With/without label, placeholder, helper text. Selected value display with dropdown arrow indicator. Error and disabled states. Supports search within the modal.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | string | Field label |
| `placeholder` | string | Placeholder when empty |
| `options` | array | List of options |
| `value` | any | Selected value (displayed) |
| `error` | boolean | Error state |
| `disabled` | boolean | Disabled state |

## Behavior

Tap opens Input Modal / Selection List Template. Selected value displays in the field with a dropdown arrow indicator. Arrow rotates on open. Search within modal when options list is long.
