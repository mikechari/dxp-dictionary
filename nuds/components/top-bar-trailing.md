# Top Bar — Trailing (Building Block)

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

The Top Bar Trailing building block defines the trailing (right) section of the Top Bar – 1st Level. It contains action buttons implemented as Icon Actions.

---

## Structure

```
Trailing
└── Icon Actions (up to 3)
    ├── 1st Action (rightmost)
    ├── 2nd Action
    └── 3rd Action (leftmost)
```

---

## Properties

| Property | Description |
|----------|-------------|
| Component | `[Magic] Icon Action` |
| Max actions | 3 |
| Each action size | 44×44px |
| Icon size | 20×20px |

---

## Dimensions

| Property | Value |
|----------|-------|
| Action container | 44×44px per action |
| Touch target | 44pt per action |
| Gap between actions | `spacing.zero` (0px) in V2 / `spacing.x2` (8px) in V3 |

---

## Colors

| Element | Token |
|---------|-------|
| Actions surface (V3) | `color.surface.accent.primary` strong on primary |
| Actions icons (V3) | `color.content.on.color` |
| Actions surface (V2) | transparent |
| Actions icons (V2) | `color.content.subtle` |

---

## Behavior

- Actions can be **navigation** (Menu, Shopping Cart, etc.) or **toggles** (visibility)
- Each action receives its own touch target of 44pt
- Pressed state calculated using `pressed_color_calculation` util

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Part of Top Bar | Part of `NudsTopBar` / `NudsAppHeader` |
| Slot | `trailing` widget | `trailing` prop |
