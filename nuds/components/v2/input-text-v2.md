# Input Text (V2)

> **Library**: Core (v2) · **Figma**: [Frame 92629:106587](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=92629-106587)

Text field for single-line or multi-line user input. Height 48px, radius 12px. Label 14px/600, placeholder 16px. Error state with red border. Supports helper text. Frame dimensions 1920×4682px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 4682px |
| Node ID | 92629:106587 |
| Height | 48px |
| Border radius | 12px |
| Label typography | 14px / 600 |
| Placeholder typography | 16px |

**V3 handoff exists** — migrate to the latest Input Text component when updating flows.

## Usage

- Form fields (name, email, phone)
- Search inputs with icon
- Multi-line text areas
- Fields with validation feedback

## Variants

Single-line, multi-line, with/without label, helper text, error message. Error state shows red border. Optional leading icon, trailing icon, or clear button. Disabled and readonly states.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | string | Field label |
| `placeholder` | string | Placeholder text |
| `helperText` | string | Helper or error message |
| `error` | boolean | Error state (red border) |
| `disabled` | boolean | Disabled state |
| `leadingIcon` | string | Icon before input |
| `trailingIcon` | string | Icon after input (e.g., clear) |
| `multiline` | boolean | Multi-line (textarea) mode |
