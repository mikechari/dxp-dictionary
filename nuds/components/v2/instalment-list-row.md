# Instalment List Row (V2)

> **Library**: Core (v2) · **Figma**: [Frame 92550:104402](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=92550-104402)

Installment-specific row showing **Vencimento da fatura** (invoice due date), amount, and status. V2-only component for billing flows. Frame dimensions 1920×3379px.

---

## Specs / V3 Status

| Property | Value |
|----------|-------|
| Frame dimensions | 1920 × 3379px |
| Node ID | 92550:104402 |

**V2 only** — no separate V3 handoff. Reference for legacy flows.

## Usage

- Installment list in credit card statements
- Loan repayment schedule
- Bill due date rows
- Parcelamento (installment) summaries

## Variants

Row with due date (Vencimento da fatura), amount, status badge (e.g., "Pago", "Pendente"). Optional leading/trailing content for icon or secondary action. Combines with List Row patterns.

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `dueDate` | string | Vencimento da fatura |
| `amount` | string | Installment amount |
| `status` | string | Badge status (e.g., Pago, Pendente) |
| `badge` | string | Optional status badge text |
| `onPress` | function | Row press handler |

## Behavior

V2-only component for billing flows. Displays Vencimento da fatura (due date), amount, and status badge. Combines with List Row patterns for consistent list appearance.
