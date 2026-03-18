# Bottom Sheet

> **Library**: Core (v3) / First Level · **Type string**: `bottomSheet` · **File**: `NudsBottomSheet.tsx` · **Figma**: [Page 5956:3816](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5956-3816)

## Overview

A modal sheet that slides up from the bottom of the screen. Contains a drag handle, optional title, and child content.

The Bottom Sheet already exists in NuDS. The Magic v3 handoff introduces **visual changes** for the new look and feel. Only the listed changes below should be applied; existing behavior remains.

---

## Specs

| Property | Value |
|----------|-------|
| Background | `#FFFFFF` |
| Top border radius | `border.radius.2xlarge` |
| Padding | 16px |
| Shadow | `0 -2px 16px rgba(0,0,0,0.1)` |
| Drag handle | See Handle specs below |
| Title | 20px, weight 500, line-height 1.2, `#1F002F`, margin-bottom 16px |

---

## Properties

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Optional sheet title |
| `topBar` | `Top Bar v3` | Optional; add new v3 Top Bar |
| `insertHandle` | `boolean` | Show drag handle (default: `true`) |
| Children | `ReactNode` | Sheet body content |

### Handle (when `insertHandle` is true)

| Property | Value |
|----------|-------|
| Width | 40px |
| Height | 4px |
| Top padding | `spacing.x3` (12px) |
| Bottom padding | `spacing.x2` (8px) |
| Color | `surface.disabled.strong` |
| Area | Full width of sheet / total height 24px |

---

## Tokens

| Property | Token |
|----------|-------|
| Border radius | `border.radius.2xlarge` |

---

## Accessibility

### Screen Readers

| Configuration | Behavior |
|---------------|----------|
| **Default** | Announced when open; focus moves to close button |
| **Informational** | Message first, then close button |
| **Confirmation** | Confirmation message, confirm button, close button |
| **Single input** | Input with label, submit button, close button |

### Text Scaling

- Follows default behavior of elements inside the sheet

---

## Examples

Two configurations are shown side by side in the Figma handoff for reference.
