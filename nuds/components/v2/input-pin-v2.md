# Input Pin (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84830:49446](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84830-49446)

Single-digit pin input. **Pin inputs should always be combined to create a pin field.** Configurable length (e.g., 4 or 6 digits). Frame dimensions 1920×2865px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 2865px |
| Node ID | 84830:49446 |

**V3 handoff exists** — migrate to the latest Input Pin / Pin Code when updating flows.

## States

- **Initial**: First digit focused
- **Error**: Never indicate which digit is wrong (show error on full field only)

## Usage

- Build a multi-digit PIN field by composing several Input Pin components
- One-time codes (OTP)
- Card PIN or security code entry

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `value` | string | Current digit |
| `length` | number | Configurable digit count (4–6) |
| `focused` | boolean | Focus state |
| `error` | boolean | Error state (field-level) |
| `disabled` | boolean | Disabled state |

## Behavior

Compose multiple Input Pin instances to form a pin field. Auto-focus next on input, backspace to previous. On error, never indicate which digit is wrong; show error at field level only.
