# Callout Box

> **Library**: Core (v3) · **Type string**: `calloutBox` · **File**: `NudsCalloutBox.tsx`

## Overview

A highlighted container for important information, warnings, or contextual messages. Supports four semantic variants.

## Variants

| Variant | Background | Border | Icon Color |
|---------|-----------|--------|------------|
| `info` | `#F5EEF9` | `#DDC8F0` | `#652590` |
| `success` | `#E6F7EE` | `#B4E2CB` | `#0C7A3A` |
| `attention` | `#FFECD6` | `#FFD4A8` | `#AF4D0E` |
| `critical` | `#FFE5E5` | `#FFBABA` | `#D01D1C` |

## Specs

| Property | Value |
|----------|-------|
| Padding | 16px |
| Border radius | 16px |
| Border | 1px solid (variant color) |
| Gap (icon ↔ text) | 12px |
| Title | 14px, weight 600, `#1F002F` |
| Description | 14px, weight 400, `#1F002F99` |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Bold title text |
| `description` | `string` | Body text |
| `variant` | `info` \| `success` \| `attention` \| `critical` | Semantic variant |
| `icon` | `string` | Leading icon name |
