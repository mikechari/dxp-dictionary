# Info Card

> **Library**: Core (v3) · **Type string**: `infoCard` · **File**: `NudsInfoCard.tsx`

## Overview

An informational card with optional icon, title, and description. Used for tips, guides, and contextual information.

## Specs

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` |
| Border radius | 16px |
| Padding | 16px |
| Border | `1px solid #E0D6EB` |
| Icon container | 40×40px, radius 20px, bg `#F5EEF9` |
| Icon size | 20px, `#652590` |
| Gap (icon ↔ text) | 12px |
| Title | 14px, weight 600, line-height 1.3, `#1F002F` |
| Description | 14px, weight 400, line-height 1.5, `#1F002F99`, margin-top 2px |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Card heading |
| `description` | `string` | Body text |
| `icon` | `string` | Leading icon name |
| Children | `ReactNode` | Additional content |
