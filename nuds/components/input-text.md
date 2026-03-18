# Input Text

> **Library**: Core (v3) · **Type string**: `inputText` · **File**: `NudsInputText.tsx`

## Overview

Standard text input field with label, placeholder, helper text, and error state support.

## Specs

| Property | Value |
|----------|-------|
| Height | 48px |
| Border radius | 12px |
| Padding horizontal | 16px |
| Border (default) | `1px solid #1F002F1A` |
| Border (error) | `2px solid #D01D1C` |
| Background | `#FFFFFF` |
| Label | 14px, weight 600, `#1F002F`, margin-bottom 6px |
| Value text | 16px, `#1F002F` |
| Placeholder text | 16px, `#1F002F66` |
| Helper/Error text | 12px, margin-top 4px |
| Error color | `#D01D1C` |
| Helper color | `#1F002F99` |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Field label above input |
| `placeholder` | `string` | Placeholder text |
| `value` | `string` | Current value |
| `errorText` | `string` | Error message (triggers error border) |
| `helperText` | `string` | Helper text below input |
