# Pin Code (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84888:59781](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84888-59781)

Pin code input pattern. **Should be used on a prompt modal and be the only content present.** Digit boxes with error state. Frame dimensions 1920×3127px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3127px |
| Node ID | 84888:59781 |

**V3 handoff exists** — migrate to the latest Pin Code component when updating flows.

## Usage

- Transaction confirmation PIN
- Card or account verification
- Shown in modal as sole content for focused entry

## Variants

Multi-digit pin field (typically 4–6 digits). Digit boxes with empty, filled, focused, and error states.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `length` | number | 4–6 digits |
| `masked` | boolean | Mask digits for security |
| `error` | boolean | Error state on digit boxes |

## Behavior

Use on a prompt modal as the only content. Digit boxes with error state. Composes Input Pin components. Typically 4–6 digits for transaction or verification flows.
