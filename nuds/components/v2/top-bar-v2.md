# Top Bar (V2)

> **Library**: Core (v2) · **Figma**: [Frame 111060:59503](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=111060-59503)

Top navigation bar with extensive layout and behavior specs. Supports three types and configurable leading, title, and trailing areas.

---

## Types

| Type | Description |
|------|-------------|
| **Default** | Page title only |
| **Dropdown** | Context switch with chevron rotation (180° when open) |
| **Progress Bar** | Step indicator for flows |

## Leading

| Option | Use |
|--------|-----|
| **Back** | Ascending navigation (horizontal) |
| **Close** | Dismiss prompts or modals (vertical) |

## Title

- Highly recommended for context
- Can hide during scroll
- Hide in immersive experiences (e.g., QR scan)

## Trailing

- Up to 2 actions visible
- **More Options** menu via `more_horizontal` icon opens Prompt Modal
- Teams decide which actions go inside

## Scroll Behavior

- Stays fixed
- Surface color appears on scroll
- Title can hide initially

## Dropdown Behavior

- Opens Prompt Modal Dropdown
- Chevron rotates 180° when open

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1280 × 8588px |

V3 handoff exists for 1st Level and Default.
