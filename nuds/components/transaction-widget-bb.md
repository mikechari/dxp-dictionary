# Transaction Widget – Building Block

> **Figma**: [Page 5590:7665](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5590-7665)

Reusable building blocks that compose the Transaction Widget. These primitives define layout, typography, and structure for transaction list items and cards.

---

## Overview

The Transaction Widget Building Blocks are the foundational elements used to construct transaction rows and cards. They include icon/avatar slots, amount formatting, merchant/description text, and date/time placement. Part of the Magic v3 handoff.

---

## Properties

| Block | Description |
|-------|-------------|
| Leading | Icon, avatar, or category indicator |
| Content | Merchant name, description, or transaction title |
| Amount | Formatted value (positive/negative) |
| Trailing | Optional chevron or secondary action |
| Metadata | Date, time, or status |

---

## Tokens

| Element | Token |
|---------|-------|
| Primary text | `font.label.medium.default` / `color.content.default` |
| Secondary text | `font.label.small.default` / `color.content.subtle` |
| Amount (credit) | `color.content.accent.positive` |
| Amount (debit) | `color.content.default` |
| Spacing | `spacing.x4` between elements |

---

## Accessibility

- Each row: `listitem` role with descriptive label
- Amount: announced with sign and currency
- Touch target: minimum 44pt for tappable rows
