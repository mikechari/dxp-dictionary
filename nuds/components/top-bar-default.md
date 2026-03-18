# Top Bar (Default)

> **Figma**: [Page 5980:4263](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5980-4263)

The Default Top Bar is used for second- and third-level views: Dashboard, Menu, Settings, Profile, Wizards. It provides a consistent header with label, optional dropdown, status bar, and leading/trailing actions.

---

## Overview

The Top Bar (Default) is the Magic v3 update of the existing NuDS Top Bar. It replaces the dropdown-title BDC First with a new Dropdown component and uses Icon Action v3 for leading and trailing elements. Two height variants exist: **Full Bleed** (108px) and **Modal** (64px).

| Variant | Height | Usage |
|---------|--------|-------|
| Full Bleed | 108px | Standard second/third-level screens |
| Modal | 64px | Modal and overlay contexts |

---

## Anatomy

```
Top Bar (Default)
├── Status Bar (optional)
├── Leading — Icon Action v3
├── Content Area
│   ├── Label (text)
│   └── Dropdown (optional)
└── Trailing — Icon Action v3
```

The Label is static text with no interactive changes from v2. The Dropdown instantiates the new Dropdown component and replaces the legacy dropdown-title BDC First. Leading and Trailing slots use Icon Action v3.

---

## Properties

| Property | Type | Description |
|----------|------|-------------|
| Label | `string` | Header text (no changes from v2) |
| Dropdown | `Dropdown` | Instantiate new Dropdown component; replaces dropdown-title BDC First |
| Status Bar | `boolean` | Show/hide system status bar |
| Leading | `Icon Action v3` | Leading action(s) |
| Trailing | `Icon Action v3` | Trailing action(s) |

---

## Behavior

### Scroll State

The Top Bar adapts to scroll context. Ensure scroll state behavior is preserved when implementing.

### Touch Target

- Minimum touch target for all interactive elements: **44pt**

---

## Tokens

| Element | Token |
|---------|-------|
| Typography | `font.label.medium.strong` |
| Surface (1st level) | `color.surface.default` |
| Surface (2nd levels) | Varies by context; use semantic tokens |
| Theming | Semantic tokens for light/dark and theme variants |

---

## Accessibility

### Screen Readers

- Use focus grouping for the Top Bar region
- Announce label and dropdown state
- Each Icon Action: descriptive label and role

### Text Scaling

- Supports **4 levels** of text scaling
- Layout remains stable; truncate text if needed

---

## Examples

| Variant | Description |
|---------|-------------|
| Full Bleed | 108px height, full-width header for Dashboard, Menu, Profile |
| Modal | 64px height, compact header for modal overlays |
