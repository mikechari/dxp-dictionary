# Notification

> **Library**: Core (v3) · **Type string**: `notification` · **File**: `NudsNotification.tsx`

## Overview

In-app notification banner with semantic variants. Displayed with a colored left border for visual emphasis.

## Variants

| Variant | Background | Border | Icon |
|---------|-----------|--------|------|
| `info` | `#E8F0FE` | `#1A73E8` | ℹ |
| `success` | `#E6F4EA` | `#0C7A3A` | ✓ |
| `warning` | `#FFF3E0` | `#AF4D0E` | ⚠ |
| `critical` | `#FDECEA` | `#D01D1C` | ✕ |

## Specs

| Property | Value |
|----------|-------|
| Padding | 16px |
| Border radius | 12px |
| Left border | 4px solid (variant color) |
| Gap (icon ↔ text) | 12px |
| Icon | 16px |
| Title | 14px, weight 600, `#1F002F` |
| Description | 14px, weight 400, `#1F002F99` |
| Width | 100% |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Bold heading text |
| `description` | `string` | Body text |
| `variant` | `info` \| `success` \| `warning` \| `critical` | Semantic variant |
