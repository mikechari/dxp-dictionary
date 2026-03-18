# Button

> **Library**: Core (v3) · **Status**: Ready for dev · **Type strings**: `elevatedButton`, `outlinedButton`, `ghostButton`, `destructiveButton`, `buttonV3`, `buttonIconV3` · **File**: `NudsButton.tsx` · **Figma**: [Page 9546:22355](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=9546-22355)

Buttons are controls that let users take action, make choices, and move forward.

---

## Sub-components

| # | Frame | Position | Description |
|---|-------|----------|-------------|
| 1 | `6882:10763` "Button" | x=-2164 | Main handoff (8208px) — full spec |
| 2 | `20552:2412` "Button" | x=-784 | Secondary button update (1655px) — token changes |

---

## Overview

The Button has five variants:

| # | Variant | Background | Text | Border |
|---|---------|-----------|------|--------|
| 1 | **Primary** | `#820AD1` | `#FFFFFF` | none |
| 2 | **Secondary** | `#F0ECF5` | `#1F002F` | `1px solid #1F002F1A` |
| 3 | **Ghost** | `transparent` | `#820AD1` | none |
| 4 | **Destructive** | `#D01D1C` | `#FFFFFF` | none |
| 5 | **Icon** | per variant | per variant | per variant |

---

## Changes from NuDS v2

- **Button Standard**: Change font size to `font.label.small.strong`. Change icon size to use Icon Token: `icon.size.medium`
- **Button Compact**: Change font size to `font.label.xsmall.strong`. Change icon size to use Icon Token: `icon.size.small`

---

## Dimensions

### Standard (default)

| Property | Value |
|----------|-------|
| Width | Hug |
| Height | **48px** |

### Compact

| Property | Value |
|----------|-------|
| Width | Hug |
| Height | **40px** |

### Standard – Expanded

| Property | Value |
|----------|-------|
| Width | **Fill** |
| Height | **48px** |

### Compact – Expanded

| Property | Value |
|----------|-------|
| Width | **Fill** |
| Height | **40px** |

### Standard – Icon Variant

| Property | Value |
|----------|-------|
| Width | **48px** |
| Height | **48px** |

### Compact – Icon Variant

| Property | Value |
|----------|-------|
| Width | **40px** |
| Height | **40px** |

All dimension specs apply to Primary, Secondary, Ghost, and Destructive variants.

---

## Internal Dimensions

| Element | Width | Height |
|---------|-------|--------|
| Leading Icon | 16px | 16px |
| Trailing Icon | 16px | 16px |

### Spacing

Gap between icon and label: `spacing.x1` (4px)

---

## Typography

| Mode | Token |
|------|-------|
| Standard | `font.label.small.strong` |
| Compact | `font.label.xsmall.strong` |

---

## Border Radius

24px (pill) — all variants.

---

## Shadow

The component must support the `shadow` prop.

---

## On Color (new prop)

A Boolean property (`true`/`false`) that must be added to all Button types (Primary, Secondary, Ghost, Destructive, Icon). Exposed in Button and Button Group Building Blocks.

### On Color — Enabled

| Variant | Content Token | Surface Token |
|---------|--------------|---------------|
| Primary | `color.content.accent.primary` | `color.surface.on.color` |
| Secondary | `color.content.on.color` | `color.surface.subtle.on.color` (new token) |
| Ghost | `color.content.on.color` | — |
| Destructive | `color.content.feedback.critical` | `color.surface.on.color` |
| Icon | `color.content.accent.primary` | `color.surface.on.color` |

### On Color — Pressed

The `pressed_color_calculation` util should be used to calculate the Pressed colors.

### On Color — Loading

Same tokens as Enabled state (spinner uses content token).

### On Color — Dark Mode

Supported. All tokens are semantic, so Dark Mode renders automatically.

---

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Button text |
| `type` | `primary` \| `secondary` \| `ghost` \| `destructive` | V3 variant |
| `expand` | `boolean` | Full-width mode (Fill) |
| `compact` | `boolean` | Compact height (40px) |
| `disabled` | `boolean` | Disabled state (bg `#E8E5EA`, color `#1F002F4D`, opacity 0.5) |
| `loading` | `boolean` | Loading spinner (16px, replaces label) |
| `leadingIcon` | `string` | Icon before label (16px) |
| `trailingIcon` | `string` | Icon after label (16px) |
| `backgroundColor` | `string` | Custom background override |
| `color` | `string` | Custom text color override |
| `semanticsLabel` | `string` | Accessibility label |
| `shadow` | `boolean` | Enable shadow |
| `onColor` | `boolean` | On-color mode (for use on colored backgrounds) |

---

## Button Icon V3

Icon-only circular button variant (`buttonIconV3`):
- Standard: 48×48px, Compact: 40×40px
- Border radius: 50% (circular)
- Icon: 20px centered (Standard) / 16px (Compact)
- Same variant colors as Button

---

## Accessibility

### Screen Readers

The entire button is a single focusable element. Announced with its label text.

### Text Scaling

Button text scales with system settings. Component height does not change.

---

## Platform Mapping

| Property | Flutter (`NuDSTokens`) | Web (screen-builder) |
|----------|----------------------|---------------------|
| Component | Button / ButtonV3 | `NudsButton` / `NudsButtonIconV3` |
| Type string | `buttonV3` / `buttonIconV3` | `buttonV3` / `buttonIconV3` in `COMPONENT_REGISTRY` |
| Category | Buttons | Buttons |
| File | — | `screen-builder/src/components/preview/nuds/NudsButton.tsx` |
