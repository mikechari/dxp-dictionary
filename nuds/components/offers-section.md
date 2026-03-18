# Offers Section

> **Figma**: [Page 18846:15758](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=18846-15758)

A section component that displays product offers, promotions, or recommendations in a structured layout. Used for surfacing contextual offers within app flows.

---

## Overview

The Offers Section surfaces relevant offers to the user in a consistent, scannable format. It supports multiple offer cards or items in a horizontal or vertical arrangement, depending on the context. The component is part of the Magic v3 handoff and follows the updated visual standards.

---

## Properties

| Property | Type | Description |
|----------|------|-------------|
| Title | `string` | Optional section heading |
| Subtitle | `string` | Optional supporting text below the title |
| Offers | `array` | List of offer items to display |
| Layout | `horizontal` \| `vertical` | Arrangement of offer cards |
| Max visible | `number` | Maximum number of offers shown before scroll/pagination |

---

## Tokens

| Element | Token |
|---------|-------|
| Section background | `color.surface.default` |
| Title | `font.title.medium.strong` / `color.content.default` |
| Subtitle | `font.label.small.default` / `color.content.subtle` |
| Card background | `color.surface.subtle` |
| Border radius | `border.radius.large` |
| Spacing between items | `spacing.x4` |

---

## Accessibility

### Screen Readers

- Section container: `region` with `aria-label` describing the offers context
- Each offer card: `button` or `link` with descriptive label including offer type and value
- Announce offer count when applicable (e.g., "3 offers available")

### Text Scaling

- Title and subtitle scale up to **1.3x**
- Offer content follows default text scaling behavior
- Layout remains readable at all scaling levels
