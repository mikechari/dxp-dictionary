# Libraries — NuDS Component Organization

> Source: [NuDS Magic App – Handoff (Figma)](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4016-2862)

NuDS elements are categorized into three libraries based on their scope and intended use. Each component's handoff specifies which library it belongs to via the **Namespace** field.

---

## Core (v3)

**Scope**: Library with core app elements, personalized for Magic's look and feel.

### Description

The Core library contains the foundational building blocks of the Magic App. These are the most widely used components and tokens that define the app's visual identity. The "v3" designation indicates the third major iteration of the core NuDS library.

### What Belongs Here

- Design tokens (colors, spacing, typography, radii, elevation)
- Layout primitives (scaffold, column, row, container, padding, sizedBox, center, stack)
- Text components (text, sectionTitle, labelDescription, textLink)
- Buttons (buttonV3, buttonIconV3, iconButton, buttonLink)
- Lists (listRow, listSection)
- Cards (card, contentCard, infoCard, expandableCard, calloutBox)
- Input components (inputText, inputPassword, textField, searchBar, toggle, checkbox, radio)
- Media components (image, icon, avatar, divider, tag, badge, progressBar)
- Feedback components (notification, bottomSheet, dialog, snackbar)
- Navigation components (topBar, tabBar, bottomBar)

### Characteristics

- Components are the most generic and reusable
- Personalized for Magic's brand identity (Nu purple `#820AD1`, Nu Sans fonts)
- Must be thoroughly tested across all supported states
- Highest stability requirements — breaking changes require migration plans

---

## First Level

**Scope**: Library for global elements on the App's First Level.

### Description

The First Level library contains components and patterns specific to the app's main landing experience — the first screen users see after authentication. These components often combine multiple Core components into higher-level compositions.

### What Belongs Here

- App header (appHeader)
- Home screen widgets (widget2x2, widget4xN)
- Grid layout (gridLayout)
- Nudge components (nudge)
- Carousel (carousel)
- Action row (actionRow)
- Section titles with navigation

### Characteristics

- Components are specific to the home/landing experience
- Often compose Core components into larger patterns
- May include business-logic-aware components (e.g., personalized nudges)
- Card gradient colors (`card01: #820AD1`, `card02: #AA68FF`) are commonly used here
- Widget sizing follows the 2x2 (165.5px) and 4xN grid system

---

## Private Banker

**Scope**: Specific library for core elements used to represent AIPB (Lila).

### Description

The Private Banker library contains components and token overrides specific to the AIPB (Assessoria Internacional de Private Banking) experience, branded as "Lila". This library may override Core tokens with AIPB-specific values while maintaining structural compatibility.

### What Belongs Here

- AIPB-branded token overrides
- Custom themed components with Lila visual identity
- Specialized components unique to the private banking experience
- Components that share structure with Core but have different visual treatment

### Characteristics

- Extends or overrides Core (v3) tokens
- Maintains structural compatibility with Core components
- May introduce unique typography, color palettes, or spacing adjustments
- Scoped to the private banking product area

---

## Library Selection Guide

When creating or categorizing a new component:

```
Is the component used app-wide in Magic?
├── YES → Core (v3)
│
├── NO → Is it specific to the home/landing screen?
│        ├── YES → First Level
│        └── NO → Is it specific to AIPB/Private Banking?
│                 ├── YES → Private Banker
│                 └── NO → Core (v3) (default)
```

---

## Namespace in Code

The library/namespace affects where components are stored in the codebase:

| Library | screen-builder path | nu-app path |
|---------|-------------------|-------------|
| Core (v3) | `src/components/preview/nuds/` | `lib/parsers/`, `lib/widgetbook/components/` |
| First Level | `src/components/preview/nuds/` (same dir, distinguished by category) | `lib/parsers/` |
| Private Banker | TBD (future) | TBD (future) |

All components share the same `COMPONENT_REGISTRY` regardless of library. The namespace is metadata for organizational and handoff purposes.

---

## Version History

| Version | Description |
|---------|-------------|
| Core v1 | Original NuDS component library |
| Core v2 | Updated with Material Design alignment (legacy button types: `elevatedButton`, `outlinedButton`, `ghostButton`) |
| Core v3 | Current version — unified component APIs (`buttonV3`), Nu Sans typography, updated color system |
