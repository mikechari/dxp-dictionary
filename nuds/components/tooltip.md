# Tooltip

> **Library**: Core (v3) · **Type string**: `tooltip` · **File**: `NudsTooltip.tsx`

## Overview

A contextual popup that appears above its target element. Shows brief explanatory text.

## Specs

| Property | Value |
|----------|-------|
| Background | `#1F002F` |
| Border radius | 8px |
| Padding | 6px vertical, 12px horizontal |
| Text | 12px, `#FFFFFF` |
| Position | centered above target, margin-bottom 6px |
| Arrow | 5px triangle pointing down, same color as background |
| White space | nowrap |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `message` | `string` | Tooltip text |
| Children | `ReactNode` | Target element |
