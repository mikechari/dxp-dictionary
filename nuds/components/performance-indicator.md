# Performance Indicator

> **Figma**: [Page 12083:9356](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=12083-9356)

A compact component that displays performance metrics, progress, or status. Used for investment returns, savings growth, credit score, or similar quantitative indicators.

---

## Overview

The Performance Indicator shows a single metric or comparison (e.g., percentage change, trend) in a concise format. It supports positive, negative, and neutral states with appropriate visual treatment. Part of the Magic v3 handoff.

---

## Properties

| Property | Type | Description |
|----------|------|-------------|
| Value | `string` \| `number` | Primary metric to display |
| Label | `string` | Optional label or context |
| Trend | `positive` \| `negative` \| `neutral` | Visual state for the indicator |
| Unit | `string` | Optional unit (%, R$, etc.) |
| Comparison | `string` | Optional comparison text (e.g., "vs last month") |

---

## Tokens

| Element | Token |
|---------|-------|
| Value (positive) | `color.content.accent.positive` |
| Value (negative) | `color.content.accent.negative` |
| Value (neutral) | `color.content.default` |
| Label | `font.label.small.default` / `color.content.subtle` |
| Value typography | `font.title.small.strong` |

---

## Accessibility

### Screen Readers

- Announce value with full context (e.g., "Performance: +12.5% compared to last month")
- Include trend direction in the label for positive/negative states
- Use `aria-live` for dynamic updates if value changes

### Text Scaling

- Value and label scale up to **1.3x**
- Ensure sufficient contrast for trend colors in all themes
