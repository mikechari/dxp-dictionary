# List Section

> **Library**: Core (v3) · **Type string**: `listSection` · **File**: `NudsListSection.tsx`

## Overview

A container that groups multiple List Row items under an optional section title. Provides the visual card treatment for list groups.

## Specs

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` (default) |
| Border radius | 24px (default) |
| Title | 20px, weight 500, line-height 1.2, `#1F002F`, padding-bottom 8px |
| Overflow | hidden |

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Section header text |
| `backgroundColor` | `string` | Custom background |
| `borderRadius` | `number` | Custom radius (default: 24) |
| Children | `ReactNode` | List Row items |
