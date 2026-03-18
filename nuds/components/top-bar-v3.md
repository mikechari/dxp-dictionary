# Top Bar — 1st Level V3

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

The V3 update to the Top Bar – 1st Level introduces an illustrated background, a Pull to Refresh state, and updated token specifications. This is the latest version of the Top Bar for the Magic App.

---

## States Overview

| State | Height | Description |
|-------|--------|-------------|
| **Default** | Status bar + 76px content + 32px safe area | Normal view with Avatar, greeting, tier, actions |
| **Scrolled** | Status bar + compact content + 32px safe area | Avatar/actions move outside visible area, background becomes `accent.primary` |
| **Pull to Refresh** | Status bar + 112px content + 32px safe area | Extended state showing Nu logo with "fireflies" animation |

### Scroll Behavior (V3 Updates)

When scrolling:
- Avatar and Action Icons move **upward** and stop outside the Top Bar visible area
- Background color becomes `accent.primary`
- The Top Bar height changes from 124px to 80px

### Pull to Refresh

When triggered:
- The Top Bar height extends to 200px
- Avatar and Action Icons move upward outside the visible area
- The Nu logo descends from outside to the middle of the Top Bar
- "Fireflies" (tiny Lottie animation clips) appear around the street light poles

---

## Anatomy V3

The V3 anatomy includes:

| Element | Type | Description |
|---------|------|-------------|
| **Container** | frame | Groups all elements |
| **Status Bar** | system | Time, WiFi, cellular, battery |
| **Avatar** | widget | User profile image |
| **Title** | text | Greeting to the customer |
| **Subtitle** (optional) | text | Tier info (Ultravioleta, Nubank+, etc.) |
| **Actions** (optional) | widget | Processing status or navigation actions |

---

## Structure / Tokens (V3)

### Dimensions

| State | Status Bar | Content | Safe Area |
|-------|-----------|---------|-----------|
| Default | Device-dependent | 76px | 32px (border-radius) |
| Scrolled | Device-dependent | Compact | 32px (border-radius) |
| Pull to Refresh | Device-dependent | 112px | 32px (border-radius) |

### Spacing (V3)

| Property | Token |
|----------|-------|
| Padding left | `spacing.x4` (16px) |
| Padding right | `spacing.x4` (16px) |
| Padding top | `spacing.x4` (16px) |
| Padding bottom | `spacing.x4` (16px) |
| Gap: Avatar ↔ Content Area | `spacing.x3` (12px) |
| Gap: Content Area ↔ Trailing | `spacing.x3` (12px) |
| Gap: Between Actions | `spacing.x2` (8px) |
| Safe area for background image | `spacing.x8` (32px) |

### Colors (V3)

| Element | Token |
|---------|-------|
| Background surface | MVP image (geo-specific later) |
| Actions surface | `color.surface.accent.primary` strong on primary |
| Actions icons | `color.content.on.color` |
| First name content | `color.on.color` |
| Tier information | `color.content.on.color` |

### Pressed State

| Element | Token |
|---------|-------|
| Surface | `color.pressed.surface.overlay.subtle` |
| Content | `color.pressed.content.subtle.on.color` |

### Touch Target

- Avatar and Actions: **44pt**
- Up to 3 general actions allowed

---

## Accessibility (V3)

### Screen Readers

Localized strings:

**With tier info:**

| Locale | Template |
|--------|----------|
| PT-BR | "Olá {name}. Você é {tier}" |
| ES (All) | "Hola {name}. Eres {tier}" |
| EN | "Hi {name}. You are {tier}" |

**Without tier info:**

| Locale | Template |
|--------|----------|
| PT-BR | "Olá {name}." |
| ES | "Hola {name}." |
| EN | "Hi {name}." |

### Text Scaling

- Text increased limit: **1.5x** (updated from 1.3x in V2)
- Text will be truncated if longer
- Component height should not change

---

## Theming

No specific theming definition. Semantic tokens ensure the Top Bar works in any theme and mode.
