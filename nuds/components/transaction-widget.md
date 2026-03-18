# Transaction Widget

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 5544:6521](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5544-6521)

Large widget component for displaying transaction-related content. Full handoff specs with extensive metadata.

---

## Overview

Transaction Widget is a major component with full handoff documentation (~1908 lines metadata). Used for transaction lists, summaries, and related actions on the Magic App home.

---

## Specs

Full dimensional, spacing, and token specs are documented in the Figma handoff page. Component integrates with the Widgets Grid layout system.

---

## Properties

Properties include transaction data binding, actions, states (loading, empty, error), and layout variants. See Figma for the complete property list.

---

## Tokens

Token usage covers:
- Dimensions and padding
- Typography (labels, amounts, dates)
- Colors (surface, content, accents)
- Spacing and gaps

---

## Accessibility

- Screen reader announcements for transaction items, amounts, and actions
- Focus order follows visual layout
- Text scaling support at 4 levels
- Localized strings for amounts and dates

---

## Related

- **Section Title**: Often used as header above Transaction Widget
- **Widgets Grid**: Transaction Widget participates in grid layout (supported sizes: 4×1, 4×2, 4×3)
