# Notification Badge & Notification

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 4012:100](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4012-100)

This page contains two sub-components: **Notification Badge** and **Notification** (updates).

---

## Sub-components

| # | Frame | Position | Description |
|---|-------|----------|-------------|
| 1 | `4012:155` "Notification Badge" | x=0 | Badge with label On/Off prop |
| 2 | `22241:21963` "Notification – Updates" | x=1474 | Updated Notification component |

---

## Notification Badge

### Overview

Add Label as a prop of Notification Badge: Label Off, Label On. Notification Badge already exists in NuDS Core Library.

### Properties

The label is an **On/Off** prop available on the Notification Badge.

| State | Description |
|-------|-------------|
| On | Label text visible |
| Off | Label hidden (dot only) |

### Tokens — Size

| Context | Size |
|---------|------|
| Avatar Medium | 16px |
| Avatar Large | 20px |

### Tokens — Font Size

| Badge Size | Font Token |
|-----------|-----------|
| 16px | per token spec |
| 20px | per token spec |

### Tokens — Colors

`color.surface.default` is the default border value. The color can be customized by teams for background harmony.

### Accessibility — Text Scaling

Max text scale: **130%**

---

## Notification (Updates)

### Overview

Updated Notification component with:
- Dotted variant
- Numbered variant
- Accent, Neutral, Success, Attention, Critical color types

### Properties

| Property | Options |
|----------|---------|
| On Color | configurable |
| Type | Dotted, Numbered |
| Color variants | Accent, Neutral, Success, Attention, Critical |

### Tokens — Colors

Color tokens for foreground/background per variant, including theming support.

### Examples

Shown in Top Bar context (1st level – Illustrated Top Bar and 1st level – Top Bar).

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Badge / Notification | `NudsBadge` / `NudsNotification` |
| Type string | `badge` / `notification` | in `COMPONENT_REGISTRY` |
