# Snackbar (Toast)

> **Library**: Core (v3) · **Type string**: `snackbar` · **File**: `NudsSnackbar.tsx`

## Overview

A transient notification bar at the bottom of the screen. Auto-dismisses after a timeout.

## Variants

| Variant | Background | Text |
|---------|-----------|------|
| `info` | `#1F002F` | `#FFFFFF` |
| `success` | `#0C7A3A` | `#FFFFFF` |
| `attention` | `#AF4D0E` | `#FFFFFF` |
| `critical` | `#D01D1C` | `#FFFFFF` |

## Specs

| Property | Value |
|----------|-------|
| Border radius | 12px |
| Padding | 12px vertical, 16px horizontal |
| Gap | 8px |
| Message | 14px, weight 500 |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `message` | `string` | Snackbar message text |
| `variant` | `info` \| `success` \| `attention` \| `critical` | Color variant |
