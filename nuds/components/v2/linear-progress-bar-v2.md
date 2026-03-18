# Linear Progress Bar (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84888:62910](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84888-62910)

Progress indicator with two variants: **Information Field · Single Bar Chart** and **Button Link**. Determinate fill 0–100%. Shows completion or proportional value. Frame dimensions 1920×2344px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 2344px |
| Node ID | 84888:62910 |

**V3 handoff exists** — includes Compact and Stepped variants. Migrate when updating flows.

## Usage

- Progress (e.g., upload, steps)
- Usage or limit indicators (e.g., credit usage)
- Proportional data (bar chart style)

## Variants

Information Field, Single Bar Chart, Button Link. Linear bar with optional label and percentage. Determinate fill 0–100%.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `value` | number | Progress value (0–100) |
| `label` | string | Optional label text |
| `showPercentage` | boolean | Display percentage |
| `variant` | string | `informationField` \| `singleBarChart` \| `buttonLink` |

## Behavior

Determinate fill from 0–100%. Information Field and Single Bar Chart variants show proportional data. Button Link variant combines progress with link-style CTA.
