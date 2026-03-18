# Segmented Control

> **Library**: Core (v3) · **Type string**: `segmentedControl` · **File**: `NudsSegmentedControl.tsx`

## Overview

A tab-like control for switching between mutually exclusive options within a single view.

## Specs

| Property | Value |
|----------|-------|
| Container radius | 12px |
| Container background | `#F4F2F5` |
| Container padding | 2px |
| Segment padding | 8px vertical, 12px horizontal |
| Segment radius | 10px |
| Active background | `#FFFFFF` |
| Active shadow | `0 1px 3px rgba(0,0,0,0.1)` |
| Active text | 14px, weight 600, `#1F002F` |
| Inactive text | 14px, weight 400, `#1F002F99` |
| Transition | 200ms |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `items` | `Array<{label: string}>` | Segment options |
| `selectedIndex` | `number` | Active segment index |
