# Transaction Feed (V2)

> **Library**: Core (v2) · **Figma**: [Frame 84897:69742](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=84897-69742)

Full transaction history list. Aggregates Transaction List Rows with date grouping, infinite scroll, and filter support. Used on account activity and payment history screens.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 5107px |

### Behavior

- Date grouping (e.g., "Today", "Yesterday", "March 12")
- Infinite scroll or pagination
- Filter support (category, status, date range)
- Loading and empty states
- Pull-to-refresh where applicable

### Usage

- Account activity screens
- Payment history
- Spending overview

### States

- Loading: Skeleton rows or spinner
- Empty: Empty state with CTA
- Error: Retry or error message

### Grouping

- Date headers (Today, Yesterday, date)
- Optional category or merchant grouping

### V3 Status

V2 only. No V3 handoff.
