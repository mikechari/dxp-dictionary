# Nav Bar

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:5](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-5)

The Nav Bar is the primary bottom navigation component for the Magic App. It provides quick access to the Home screen, customizable views, and the Assistant.

---

## Overview

The Nav Bar is composed of three main areas:

| Area | Description |
|------|-------------|
| **Home (Action)** | Fixed left button — navigates to the Home screen |
| **Views Panel** | Center scrollable area with customizable view icons |
| **Assistant (Action)** | Fixed right button — navigates to the Assistant screen |

### Variants

| Variant | Description |
|---------|-------------|
| **Complete** | Shows all three areas (Home + Views + Assistant) |
| **Trailing only** | Simplified variant |

### States

| State | Description |
|-------|-------------|
| **Skeleton: false** | Normal rendered state |
| **Skeleton: true** | Loading skeleton |

---

## Properties

| Property | Type | Description |
|----------|------|-------------|
| `variant` | `complete` \| `trailing_only` | Nav Bar variant |
| `skeleton` | `boolean` | Show skeleton loading state |
| `active` | `string` | Active view identifier (home, assistant, 1st–7th view) |
| `views` | `View[]` | Array of customizable view items |

### View Button — Home

The first (left) action button is permanently set as the Home screen view. This view is not changeable or customizable.

### View Button — Assistant

The last (right) action button is permanently set as the Assistant screen view. This view is not changeable or customizable.

### Views Panel

The center area displays additional views beyond Home and Assistant:

- Supports up to **7 views** (actions)
- Touch target per view icon: **48px**
- Icons are customizable per customer segment and interaction
- At least 1 icon is necessary in the Views panel
- Default icon: `icon.placeholder`

### Labels

Labels appear below the active view icon:

| Token | Value |
|-------|-------|
| Text style | `font.label.xsmall.strong` |
| Color | `color.content.accent.primary` |

Labels are customized along with the view icon.

---

## Anatomy

The Nav Bar internal structure:

```
Nav Bar (375 × 108px)
├── Navbar container (16px padding)
│   ├── Background container (343 × 48px)
│   │   ├── Action container (Home) — 48 × 48px
│   │   ├── Views container — flexible width
│   │   └── Action container (Assistant) — 48 × 48px
│   ├── Mask container (visual masks for active highlight)
│   │   ├── Action mask (48 × 48px)
│   │   ├── Views mask (flexible)
│   │   ├── Action mask (48 × 48px)
│   │   └── Active highlight (40 × 40px, rounded)
│   └── Icons container
│       ├── Action Icon (Home) — 48 × 48px, icon 20 × 20px
│       ├── Views container (View Icons) — 40 × 40px each, icon 20 × 20px
│       └── Action Icon (Assistant) — 48 × 48px, icon 20 × 20px
└── Label row (343 × 16px)
```

---

## Behavior

### View Panel Content Overflow

When there are more views than fit in the available width:

- The view panel width resizes according to the number of views
- Width is limited by screen width
- Last icon is partially visible to indicate more content
- Minimum padding between elements: **16px**
- **Scroll is enabled** when content overflows

### View Panel Scroll

When content overflows, users can scroll freely through the views.

### Pressed State

The Nav Bar supports three states for view transitions:

1. **Start** — Initial state with current active view highlighted
2. **Transition** — Visual feedback during press, active highlight moves
3. **Finish** — New active view is highlighted, label updates

The active highlight (40 × 40px rounded rectangle) animates between positions.

---

## Structure / Tokens

### Dimensions

| Property | Value |
|----------|-------|
| Component width | Screen width (responsive) |
| Component height | 108px |
| Navbar container padding | 16px |
| Action icon container | 48 × 48px |
| Icon size | 20 × 20px |
| View icon container | 40 × 40px |
| Active highlight | 40 × 40px |
| Label height | 16px |

### Spacing

| Property | Token |
|----------|-------|
| Container padding | `spacing.x4` (16px) |
| Between view icons | inherent from flex layout |

### Colors

| Element | Token |
|---------|-------|
| Active highlight | accent surface |
| Active icon | `color.content.on.color` (when highlighted) |
| Inactive icon | `color.content.subtle` |
| Label text | `color.content.accent.primary` |

---

## Accessibility

### Screen Readers

- Each action button (Home, Assistant) should have semantic labels
- View icons should announce their view name
- Active state should be communicated to assistive technology
- Focus order: Home → Views (left to right) → Assistant

### Text Scaling

- Label text follows text scaling guidelines
- Component height should not change regardless of text scaling

---

## Examples

The Nav Bar is used in all first-level views:

| Context | Configuration |
|---------|---------------|
| Home screen | Home active, views visible |
| Shopping view | Shopping view active |
| Assistant | Assistant action active |
| Scrolled views | Content overflow with scroll |

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Custom Nav Bar widget | `NudsBottomBar` / `NudsTabBar` |
| Type string | `bottomBar` | `bottomBar` in `COMPONENT_REGISTRY` |
| Category | Navigation | Navigation |
