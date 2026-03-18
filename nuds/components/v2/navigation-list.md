# Navigation List (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84888:55314](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84888-55314)

Full navigation menu. **Tallest V2 component at 6910px.** Vertical list of actionable rows with section grouping. V2-only. Frame dimensions 2064×6910px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 2064 × 6910px |
| Node ID | 84888:55314 |

**V2 only** — no V3 handoff. Tallest frame at 6910px. Reference for legacy flows.

## Usage

- Main app navigation menus
- Settings and preferences
- Sectioned navigation structures

## Variants

Vertical list with sections, icons, labels, chevrons, and optional badges. Composes multiple List Row and List Title components. Actionable rows with section grouping.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `sections` | array | Section configs with title and items |
| `selectedId` | string | Currently selected row ID |
| `onSelect` | function | Row selection handler |

## Behavior

V2-only. Tallest component at 6910px. Vertical list of actionable rows grouped by section. Composes List Row and List Title. Used for main app navigation.
