# List Row (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84888:52890](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84888-52890)

Single list item with **leading** (icon/avatar), **primary + secondary labels**, and **trailing** (chevron/value). Padding 20px horizontal, 16px vertical. Actionable cursor. Base building block for lists, menus, and selectors. Frame dimensions 1920×4397px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 4397px |
| Node ID | 84888:52890 |
| Padding | 20px horizontal / 16px vertical |

**V3 handoff exists** — migrate to the latest List Row component when updating flows.

## Usage

- Settings lists
- Transaction or notification rows
- Selection lists (with checkbox/radio)
- Navigation items

## Variants

Leading icon/avatar, primary label, secondary label, trailing chevron/value/action. Single-line and two-line. Disabled, selected, pressed states. Actionable cursor on press.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | string | Primary label |
| `subtitle` | string | Secondary label |
| `leadingIcon` | string | Leading icon or avatar |
| `trailingIcon` | string | Chevron or value |
| `disabled` | boolean | Disabled state |
| `selected` | boolean | Selected state |
| `onPress` | function | Row press handler |
