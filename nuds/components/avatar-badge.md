# Avatar Badge

> **Library**: Core (v3) · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:2, frame 23663:7351](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-2)

The Avatar Badge is a small decorative indicator placed on the Avatar component. It displays contextual information such as status, type, or account role through icon, initials, or image variants.

---

## Overview

The Avatar Badge is a 20×20px element positioned on the Avatar. It supports five visual variants matching the Avatar's own variant system.

---

## Variants

| # | Variant | Description |
|---|---------|-------------|
| 1 | **Icon** | Displays a small icon inside the badge |
| 2 | **Initials** | Shows text initials |
| 3 | **Image** | Displays a small image |
| 4 | **Logo** | Displays a brand logo |
| 5 | **Flag** | Displays a country flag |

---

## Dimensions

| Property | Value |
|----------|-------|
| Width | 20px |
| Height | 20px |
| Dimensions are consistent | Across all variants |

### Internal Dimensions

| Variant | Internal Token |
|---------|---------------|
| Icon | `icon.size.small` (16px) |
| Initials | `font.label.2xsmall.strong` |

---

## Colors

| Element | Token |
|---------|-------|
| Background (fill) | `color.surface.subtle` |
| Background (border) | `color.background.default` |

---

## Accessibility

### Screen Readers

The Avatar Badge inherits accessibility context from its parent Avatar component. It does not receive independent screen reader focus.

### Text Scaling

Text scaling behavior per variant at different scale levels:

| Variant | 100% | 130% | 150% | 190% |
|---------|------|------|------|------|
| Icon | 20×20 | 20×20 | 20×20 | 20×20 |
| Initials | 20×20 | 20×20 | 20×20 | 20×20 |
| Image | 20×20 | 20×20 | 20×20 | 20×20 |
| Logo | 20×20 | 20×20 | 20×20 | 20×20 |
| Flag | 20×20 | 20×20 | 20×20 | 20×20 |

The badge dimensions remain fixed regardless of text scaling.

---

## Anatomy

The Avatar Badge follows a consistent structure across all 5 variants, each rendered at 20×20px:

```
Avatar Badge (20 × 20px)
└── Content (variant-specific)
    ├── 1. Icon → icon.size.small (16px) centered
    ├── 2. Initials → font.label.2xsmall.strong centered
    ├── 3. Image → cropped to circle
    ├── 4. Logo → cropped to circle
    └── 5. Flag → cropped to circle
```

Properties (from Figma frame `23663:7392`): 3 property variants documented with Content Block specs for each configuration.

---

## Properties (from Figma)

| # | Property | Description |
|---|----------|-------------|
| 1 | Variant with icon content | Icon badge rendering with `icon.size.small` |
| 2 | Variant with initials | Text badge with `font.label.2xsmall.strong` |
| 3 | Variant with image/logo/flag | Image-based badge cropped to circle |

---

## Tokens (from Figma)

### Dimensions

| Property | Value |
|----------|-------|
| Width | 20px |
| Height | 20px |
| Consistent across all types | ✅ |

### Internal Dimensions

| Variant | Token |
|---------|-------|
| Icon | `icon.size.small` (16px) |
| Initials | `font.label.2xsmall.strong` |

### Colors

| Element | Token |
|---------|-------|
| Default fill | `color.surface.subtle` |
| Default border | `color.background.default` |

---

## Usage Constraints

- The Avatar Badge should only be used on **Medium** (40px) and **Large** (64px) Avatar sizes
- Position follows the Avatar Badge alignment rules documented in the Avatar component
- Medium Avatar alignment: `x: 0.8, y: -0.8`
- Large Avatar alignment: `x: 0.6875, y: -0.6875`

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Part of Avatar widget | Part of `NudsAvatar` |
| Type string | `avatar` (badge prop) | `avatar` with badge enabled |
