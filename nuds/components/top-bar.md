# Top Bar — 1st Level

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

The Top Bar – 1st Level is the primary header component for first-level views in the Magic App (Home, Shopping, NuCel, Lila Hub). It combines the user's Avatar, greeting text, tier information, and action buttons.

---

## Overview

With Magic, the 1st Level Top Bar is a new addition to NuDS. The Default Top Bar (already present in v2) also has a Magic version in v3 with an updated look.

| Type | Usage |
|------|-------|
| **1st Level** | First-level views: Home, Shopping, NuCel, Lila Hub |
| **Default** | Other levels: Dashboard, Menu, Profile, Wizards, etc. |

---

## Anatomy

The Top Bar – 1st Level is composed of:

```
Top Bar – 1st Level (375 × 124px default, 375 × 108px scrolled)
├── Status Bar (375 × 48px) — time, WiFi, cellular, battery
└── Top Bar Content (375 × 80px default, 375 × 60px scrolled)
    ├── Leading — Avatar (widget)
    ├── Content Area
    │   ├── Title (Greeting) — "Hi, {name}"
    │   └── Secondary Content (Tier info) — e.g., "Ultravioleta"
    └── Trailing — Actions (up to 3 Icon Actions)
```

### Elements

| Element | Type | Description |
|---------|------|-------------|
| **Container** | frame | Groups all Top Bar elements |
| **Status Bar** | system | Displays time, WiFi, cellular, battery info |
| **Avatar** | widget | User profile image (Leading position) |
| **Greeting** | text | User's first name greeting |
| **Tier Information** | text (optional) | User's tier (Ultravioleta, Nubank+, etc.) |
| **Actions** | widget (optional) | Up to 3 Icon Action buttons (Trailing position) |

---

## Properties

### Leading (Avatar)

The Leading element receives a generic widget, but the expected component is the **Avatar**.

| Variant | When to use |
|---------|-------------|
| **Avatar Image** | User has a profile photo |
| **Avatar Initials** | User has no profile photo (default for non-PJ) |
| **Avatar Icon** | Default for PJ (Pessoa Jurídica) users without profile photo |

Additional Avatar properties available in Top Bar context:

- **Notification Badge**: Enabled for notification scenarios
- **Avatar Badge**: Enabled for Global Account scenarios

### Content Area

| Property | Token | Description |
|----------|-------|-------------|
| Title (Greeting) | `font.label.medium.default` / `color.content.default` | First name greeting |
| Tier info | `font.label.small.default` / `color.content.accent.primary` | Tier identification |

**Text constraints**:
- Both title and tier info: max **1 line**
- Text is **truncated** if it exceeds the limit

### Trailing (Actions)

The Trailing element receives a generic widget, expected to be **Icon Action** buttons:

- Up to **3 actions** allowed
- Touch target per action: **44pt**
- Actions can be navigations (Menu, Shopping Cart) or toggles (visibility)

### Status Bar

The Status Bar is a Top Bar – 1st Level property. Use the feature flag `nuds_status_bar_transparent` to keep the Status Bar transparent.

---

## Behavior

### Scroll State

The Top Bar changes when the user scrolls:

| Property | Default | Scrolled |
|----------|---------|----------|
| Total height | **124px** | **108px** |
| Avatar size | **Medium** (40px) | **Small** (32px) |
| Tier information | Visible | **Hidden** |
| Content area | Full | Compact |

### Touch Target

Different touch target areas direct navigation to different locations:

| Area | Action | Touch Target |
|------|--------|-------------|
| Avatar | Navigate to Profile screen | 44pt |
| Actions (each) | Navigate/toggle per action | 44pt |

### Pressed State

The `pressed_color_calculation` util should be used to calculate pressed colors for interactive elements.

---

## Structure / Tokens

### Dimensions

| Property | Default | Scrolled |
|----------|---------|----------|
| Width | Screen width (responsive) | Screen width (responsive) |
| Height | **124px** | **108px** |
| Status Bar height | 48px | 48px |
| Top Bar content | 80px | 60px |

### Spacing

| Property | Token |
|----------|-------|
| Padding left | `spacing.x4` (16px) |
| Padding right | `spacing.x4` (16px) |
| Padding top | `spacing.x4` (16px) |
| Padding bottom | `spacing.x4` (16px) |
| Gap: Avatar ↔ Content Area | `spacing.x4` (16px) |
| Gap: Content Area ↔ Trailing | `spacing.x4` (16px) |
| Gap: Between Actions | `spacing.zero` (0px) |

### Colors

| Element | Token |
|---------|-------|
| Surface | `color.surface.subtle` (temporary, final WIP) |
| Actions | `color.content.subtle` |
| First name (greeting) | `color.content.default` |
| Tier information | `color.content.accent.primary` |

### Theming

No specific theming definition is required. As long as all colors use semantic tokens, the Top Bar works correctly in any theme and mode.

---

## Accessibility

### Screen Readers

Focus order and semantics:

| Order | Element | Semantic Label |
|-------|---------|---------------|
| 1 | Avatar | "Profile" (button) |
| 2 | Greeting + Tier | Combined greeting text |
| 3–5 | Actions (right to left) | Action name (button) |

### Localized Strings

**With tier information:**

| Locale | Template |
|--------|----------|
| PT-BR | "Olá {name}. Você é {tier}" |
| ES | "Hola {name}. Eres {tier}" |
| EN | "Hi {name}. You are {tier}" |

**Without tier information:**

| Locale | Template |
|--------|----------|
| PT-BR | "Olá {name}." |
| ES | "Hola {name}." |
| EN | "Hi {name}." |

### Text Scaling

- Text increased limit: **1.3x**
- Text will be **truncated** if longer than the limit
- The component height should not change regardless of text scaling

---

## Examples

| Scenario | Description |
|----------|-------------|
| Nubank+ without profile photo | Avatar Initials + Nubank+ tier badge |
| Hi-Income without profile photo | Avatar Icon + tier info |
| Nu Empresas without profile photo | PJ variant with Avatar Icon |
| Global account | Avatar Badge enabled |
| Notification Badge active | Notification indicator on Avatar |
| Dark Mode | Full dark mode rendering |
| Scrolled behavior | Compact 108px height, small Avatar |

---

## Sub-components

The Top Bar – 1st Level page also documents several additional related components:

### Top Bar Illustrated — Leading

Extended variant with an illustration behind the Top Bar content area.

### Top Bar Illustrated — Content

Variant with illustration in the content/center area.

### Top Bar Illustrated — Trailing

Variant with illustration in the trailing/actions area.

### Top Bar — Illustrated (Full)

Full-width illustrated variant for promotional or seasonal contexts.

### Top Bar — Leading

Default Top Bar variant showing only leading content.

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Custom Top Bar widget | `NudsTopBar` / `NudsAppHeader` |
| Type string | `topBar` / `appHeader` | `topBar` / `appHeader` in `COMPONENT_REGISTRY` |
| Category | Navigation | Navigation |
