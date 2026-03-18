# Badge

> **Library**: Core (v3) · **Type string**: `badge` · **File**: `NudsBadge.tsx`

## Overview

A small label for status, counts, or categories. Displays as a pill-shaped tag with semantic color variants.

## Variants

| Variant | Background | Text |
|---------|-----------|------|
| `primary` | `#652590` | `#FFFFFF` |
| `secondary` | `#F4F2F5` | `#1F002F` |
| `success` | `#E6F4EA` | `#0C7A3A` |
| `warning` | `#FFF3E0` | `#AF4D0E` |
| `critical` | `#FDECEA` | `#D01D1C` |
| `info` | `#E8F0FE` | `#1A73E8` |

## Specs

| Property | Value |
|----------|-------|
| Padding | 2px vertical, 8px horizontal |
| Border radius | 100px (full pill) |
| Font size | 12px |
| Font weight | 600 |
| Line height | 1.4 |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` / `text` | `string` | Badge text |
| `variant` | `primary` \| `secondary` \| `success` \| `warning` \| `critical` \| `info` | Color variant |
