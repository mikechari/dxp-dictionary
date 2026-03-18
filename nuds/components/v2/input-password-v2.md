# Input Password (V2)

> **Library**: Core (v2) · **Figma**: [Frame 96843:56378](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=96843-56378)

Password field with **visibility toggle** (eye icon). Masked text uses letter-spacing for security. Same dimensions as Input Text (48px height, 12px radius). Frame dimensions 1920×4519px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 4519px |
| Node ID | 96843:56378 |

**V3 handoff exists** — migrate to the latest Input Password component when updating flows.

## Usage

- Login and sign-up flows
- Password change or reset
- Any sensitive text input

## Variants

Masked (default with letter-spacing), visible (eye icon toggle), with/without label, helper text, error message. Disabled state. Optional strength indicator for onboarding.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | string | Field label |
| `placeholder` | string | Placeholder text |
| `masked` | boolean | Mask characters (default true) |
| `showToggle` | boolean | Show visibility (eye) icon |
| `error` | boolean | Error state |
| `disabled` | boolean | Disabled state |
| `showStrength` | boolean | Password strength indicator |

## Behavior

Eye icon toggles between masked (letter-spacing for security) and visible text. Same dimensions as Input Text: 48px height, 12px radius. Inherits label, placeholder, and helper text patterns.
