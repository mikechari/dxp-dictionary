# Tag

> **Library**: Core (v3) · **Type string**: `tag` · **File**: `NudsTag.tsx`

## Overview

A small categorization label. Similar to Badge but with taller height and more variants including an outlined option.

## Variants

| Variant | Background | Text | Border |
|---------|-----------|------|--------|
| `default` | `#F4F2F5` | `#1F002F` | — |
| `primary` | `#F5EEF9` | `#652590` | — |
| `success` | `#E6F7EE` | `#0C7A3A` | — |
| `attention` | `#FFECD6` | `#AF4D0E` | — |
| `critical` | `#FFE5E5` | `#D01D1C` | — |
| `outlined` | `transparent` | `#652590` | `1px solid #DDC8F0` |

## Specs

| Property | Value |
|----------|-------|
| Height | 24px |
| Padding horizontal | 8px |
| Border radius | 12px |
| Font size | 12px |
| Font weight | 600 |
| Line height | 1.3 |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Tag text |
| `variant` | `default` \| `primary` \| `success` \| `attention` \| `critical` \| `outlined` | Visual variant |
