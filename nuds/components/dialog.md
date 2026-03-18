# Dialog

> **Library**: Core (v3) · **Type string**: `dialog` · **File**: `NudsDialog.tsx`

## Overview

A centered modal dialog with scrim overlay. Used for confirmations, alerts, and focused user decisions.

## Specs

| Property | Value |
|----------|-------|
| Scrim | `rgba(0,0,0,0.4)` |
| Card background | `#FFFFFF` |
| Card border radius | 24px |
| Card padding | 24px |
| Card max width | 320px |
| Card shadow | `0 8px 32px rgba(0,0,0,0.15)` |
| Title | 18px, weight 700, line-height 1.3, `#1F002F` |
| Description | 14px, weight 400, line-height 1.5, `#1F002F99` |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Dialog heading |
| `description` | `string` | Body text |
| Children | `ReactNode` | Action buttons area |
