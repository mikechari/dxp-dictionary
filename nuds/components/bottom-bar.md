# Bottom Bar

> **Library**: Core (v3) · **Status**: Ready for dev · **Type strings**: `bottomBar`, `checkoutBottomBar` · **File**: `NudsBottomBar.tsx` · **Figma**: [Page 20562:605](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20562-605)

A fixed bottom action bar containing primary and secondary action buttons. Used in checkout flows and screens requiring persistent actions.

> **Namespace**: `nu-design-system.core.components.beta.v3.api`
> **Folder**: `nu_design_system/v3/<core><first_level>/<components><templates>/<component_name><template_name>`

---

## Overview

This is a style update resulting from the new visual standard of Interaction for **actionable**, **selectable**, and **static** elements. It affected the **Secondary Button** inside the Bottom Bar.

The Bottom Bar shows:
- A full-width **Primary Button** (top)
- An optional **Secondary Action** button (bottom, outlined style)

---

## V2 → V3 Token Changes

| Property | V2 (Before) | V3 (After) |
|----------|-------------|------------|
| **Background** | `color.surface.subtle` | `color.surface.default` |
| **Border** | — | `color.border.default` |
| **Label** | `font.label.medium.strong` | `font.label.small.strong` |

> **Note for Engineering**: Elevation tokens do not exist yet. For now, code without shadows.

---

## Specs

| Property | Value |
|----------|-------|
| Width | Full screen width (375px in design) |
| Primary Button | 375 × 48px (full width) |
| Secondary Action | 343 × 48px (with outlined style) |
| Padding | 12px vertical, 20px horizontal |
| Safe area bottom | 34px (added below) |
| Background | `color.surface.default` (`#FFFFFF`) |
| Border top | `1px solid color.border.default` |
| Gap between actions | 12px |
| Layout | flex column, centered |

---

## Secondary Action (V3 Style)

The secondary button uses the new interaction visual standard:

| Property | Token |
|----------|-------|
| Background | `color.surface.default` |
| Border | `color.border.default` |
| Label typography | `font.label.small.strong` |
| Label color | content default |

---

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `backgroundColor` | `string` | Custom background (default: `#FFFFFF`) |
| Children | `ReactNode` | Action buttons (typically 1 Primary + 1 Secondary) |

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Bottom Bar widget | `NudsBottomBar` |
| Type string | `bottomBar` / `checkoutBottomBar` | `bottomBar` in `COMPONENT_REGISTRY` |
| Category | Navigation | Navigation |
| File | — | `screen-builder/src/components/preview/nuds/NudsBottomBar.tsx` |
