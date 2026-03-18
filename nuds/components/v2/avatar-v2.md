# Avatar V2

> **Library**: Core (v2) · **File**: NuDS – Components & Templates · **Figma**: [Frame 84805:32907](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84805-32907)

User identity representation. Displays a profile image, initials, or placeholder when no image is available. Used in headers, lists, and user-facing surfaces.

---

## Properties

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 4902px |

## Variants

- **Display**: Icon, Initials, Image
- **Sizes**: Small 32px, Medium 48px, Large 64px
- **Sub-components**: Badge and Notification overlays

## Usage

- User profile headers
- Comment and review sections
- Team and contact lists
- Account and settings screens

## Behavior

Image variant loads user photo; Initials variant shows first letters of name when no image; Icon variant uses placeholder icon. Badge and Notification sub-components overlay status indicators (e.g., online, unread count).

## Tokens

Sizes map to spacing tokens (32, 48, 64px). Color tokens for background and border.

## Related

- Badge V2 (for status overlay)
- List Row V2 (avatar in list context)

## V3 Status

V3 handoff exists in the Magic Handoff file.
