# List Row

> **Library**: Core (v3) · **Type string**: `listRow` · **File**: `NudsListRow.tsx`

## Overview

A single row item in a list. Supports leading icon, primary/secondary labels, and trailing indicator. The base building block for all list-based UI.

## Specs

| Property | Value |
|----------|-------|
| Padding horizontal | 20px |
| Padding vertical | 16px |
| Leading icon size | 24px |
| Leading icon color | `#652590` |
| Gap (leading ↔ text) | 12px |
| Primary label | 16px, weight 600, line-height 1.3, `#1F002F` |
| Secondary label | 14px, weight 400, line-height 1.3, `#1F002F99`, margin-top 2px |
| Trailing icon | 20px, `#1F002F99` (default: `chevron_right` when actionable) |
| Gap (text ↔ trailing) | 12px |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `primaryLabel` | `string` | Main text |
| `secondaryLabel` | `string` | Description text |
| `leading` | `string` | Leading icon name |
| `trailing` | `string` | Trailing icon name |
| `actionId` | `string` | Action identifier (enables cursor pointer + default chevron) |
