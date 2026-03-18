# Pie Chart (V2)

> **Library**: Core (v2) · **Figma**: [Frame 122352:45598](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=122352-45598)

Data visualization circular chart. Segment colors, labels, and legend. V2-only component. Frame dimensions 1920×2425px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 2425px |
| Node ID | 122352:45598 |

**V2 only** — no separate V3 handoff. Reference for legacy flows.

## Usage

- Spending or budget breakdown
- Category distribution
- Proportional comparison (e.g., portfolio allocation)

## Variants

Pie (full circle) and donut (ring) with segment colors, labels, and legend.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `segments` | array | Data segments with value and color |
| `legend` | boolean | Show legend |
| `labels` | boolean | Show segment labels |
| `donut` | boolean | Donut (ring) vs pie style |

## Behavior

V2-only data visualization. Segments use distinct colors. Optional labels and legend. Use for proportional data (spending, budget, allocation).
