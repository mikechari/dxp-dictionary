# Tab Bar

> **Library**: Core (v3) · **Type string**: `tabBar` · **File**: `NudsTabBar.tsx`

## Overview

A bottom tab navigation bar with icons and labels for switching between main app sections.

## Specs

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` |
| Border top | `1px solid #1F002F1A` |
| Tab row height | 56px |
| Safe area bottom | 34px |
| Icon size | 24px |
| Active icon color | `#652590` |
| Inactive icon color | `#1F002F99` |
| Label (active) | 10px, weight 600, `#652590` |
| Label (inactive) | 10px, weight 400, `#1F002F99` |
| Gap (icon ↔ label) | 2px |
| Layout | flex row, justify-around |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `items` | `Array<{icon: string, label: string}>` | Tab items |
| `selectedIndex` | `number` | Active tab index |
