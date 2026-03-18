# Input Controls (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84830:48270](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84830-48270)

Three selection controls: **Checkbox** (select multiple items from a list), **Radio** (select single item from a list), **Toggle** (binary choice on/off). Each has Disabled and default (not checked) states. Frame dimensions 1920×3120px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3120px |
| Node ID | 84830:48270 |

**No V3 separate handoff** — documented in `selection-controls.md`. Use Selection Controls for V3 implementations.

## Usage

- Checkbox: multi-select lists, terms acceptance, filters
- Radio: single-choice forms (e.g., payment method)
- Toggle: on/off settings, feature flags, consent

## Variants

Each control: default (not checked), checked, disabled, error. Toggle has on/off labels. Checkbox and Radio support helper text and description.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `checked` | boolean | Selected/on state |
| `disabled` | boolean | Disabled state |
| `label` | string | Control label |
| `helperText` | string | Optional description |
| `error` | boolean | Error state (Checkbox/Radio) |

## Behavior

Checkbox allows multiple selections; Radio enforces single selection. Toggle switches between on/off. All controls support a disabled default (not checked) state with reduced interactivity.
