# Page Control (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84888:59636](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84888-59636)

Pagination dots for carousel/pager. **Active dot highlighted.** Configurable count. Shows current page and total pages. Frame dimensions 1920×1980px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 1980px |
| Node ID | 84888:59636 |

**V3 handoff exists** — migrate to the latest Page Control when updating flows.

## Usage

- Carousel or slider pagination
- Onboarding step indicators
- Horizontal scroll / swipe content indicators

## Variants

Dot indicators with active (highlighted) and inactive states. Configurable page count.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `pageCount` | number | Total number of pages (configurable) |
| `currentPage` | number | Active page index |
| `onPageChange` | function | Page change handler |

## Behavior

Pagination dots for carousel or pager. Active dot is highlighted; inactive dots use reduced opacity. Configurable count for variable-length content.
