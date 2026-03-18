# Linear Progress Bar

> **Library**: Core (v3) · **Type string**: `linearProgressBar` · **File**: `NudsLinearProgressBar.tsx`

## Overview

A horizontal progress indicator showing completion status as a filled bar.

## Specs

| Property | Value |
|----------|-------|
| Height | 4px (default) |
| Border radius | height / 2 |
| Track color | `#1F002F1A` |
| Fill color | `#652590` (accent primary) |
| Width | 100% |
| Animation | `width 300ms ease` transition |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `value` / `progress` | `number` | Progress value 0–1 |
| `color` | `string` | Fill color (default: `#652590`) |
| `backgroundColor` | `string` | Track color (default: `#1F002F1A`) |
| `height` | `number` | Bar height in px (default: 4) |
