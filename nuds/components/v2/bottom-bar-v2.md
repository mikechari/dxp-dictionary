# Bottom Bar V2

> **Library**: Core (v2) · **File**: NuDS – Components & Templates · **Figma**: [Frame 92380:87144](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=92380-87144)

Fixed bottom action bar. Anchors primary actions or navigation at the bottom of the viewport. Contains 1–2 action buttons (Primary + optional Secondary).

---

## Properties

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3624px |
| Padding | 12px / 20px |
| Safe area bottom | 34px |

## Variants

Single Primary button, or Primary + Secondary. Supports safe-area insets for notched devices.

## Usage

- Primary CTA in flows (e.g., "Continue", "Confirm")
- Tab or navigation bar at bottom
- Sticky action area on scroll
- Mobile app-style footers

## Behavior

Fixed to viewport bottom. Respects safe area (34px) for notched devices. Primary button required; Secondary optional. Use 12px vertical and 20px horizontal padding for content spacing.

## Tokens

Padding 12px/20px. Safe area 34px. Uses surface and elevation tokens.

## Related

- Button V2 (action buttons)
- Top Bar V2 (header counterpart)

## V3 Status

V3 handoff exists.
