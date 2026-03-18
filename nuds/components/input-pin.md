# Pin Code (Input Pin)

> **Library**: Core (v3) · **Type string**: `inputPin` · **File**: `NudsInputPin.tsx`

## Overview

PIN entry field with multiple individual character boxes. Used for verification codes and security PINs.

## Specs

| Property | Value |
|----------|-------|
| Box size | 48×48px each |
| Border radius | 12px per box |
| Gap between boxes | 12px |
| Border | `1px solid #1F002F1A` |
| Background | `#FFFFFF` |
| Character | 20px, `#1F002F66` |
| Label | 14px, weight 600, `#1F002F`, margin-bottom 8px |
| Layout | centered flex with gap |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `length` | `number` | Number of PIN boxes (default: 4) |
| `label` | `string` | Label text above boxes |
