# Inline Actions (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84818:47374](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84818-47374)

Horizontal row of **Icon Actions** for quick actions within lists, cards, or inline content blocks. Supports Badge and Notification overlays. Disabled state available. Frame dimensions 1920×3823px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3823px |
| Node ID | 84818:47374 |

**V3 handoff exists** — migrate to the latest Inline Actions component when updating flows.

## Usage

- Quick actions in list rows or cards
- Action buttons with notification badges
- Secondary CTAs in compact layouts
- Inline link groups (e.g., "Ver mais" / "Ajuda")

## Variants

Horizontal row of Icon Actions with leading/trailing icons and labels. Supports Badge overlay (count or label) and Notification dot overlay. Disabled state available for non-interactive actions.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | string | Action label text |
| `leadingIcon` | string | Icon before label |
| `trailingIcon` | string | Icon after label |
| `badge` | string | Optional Badge overlay (count/label) |
| `notification` | boolean | Notification overlay dot |
| `disabled` | boolean | Disabled state |

## Behavior

Composes Icon Action components in a horizontal row. Badge and notification overlays appear on top-right of the icon. Disabled actions use reduced opacity and do not respond to taps.
