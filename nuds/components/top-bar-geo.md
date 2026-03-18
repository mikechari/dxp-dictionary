# Top Bar — Geo Use Cases (Brazil)

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

This document covers the geo-specific configurations for the Top Bar – 1st Level when used in the Brazil market. It includes Avatar configurations per account type and locale-specific behavior.

---

## Avatar Configuration per Market

### Brazil (🇧🇷)

| Scenario | No Image | Image |
|----------|----------|-------|
| **1 account** | Avatar type: main, Icon: `nuds_v2_icon.user` (PF) / `nuds_v2_icon.store` (PJ) | Avatar Image (Rosetta key) |
| **≤ 2 accounts, PF selected** | Avatar Group, Icon variants | Avatar Group, Image variants |
| **≤ 2 accounts, PJ selected** | Avatar Group, Icon variants | Avatar Group, Image/Logo variants |

### USA (🇺🇸), Mexico (🇲🇽), Colombia (🇨🇴)

| Scenario | No Image | Image |
|----------|----------|-------|
| **1 account** | Avatar type: main, Initials | Avatar Image (Rosetta key) |
| **≤ 2 accounts, PF selected** | Avatar Group, Initials | Avatar Group, Image variants |

---

## Behavior — Brazil Specifics

### Leading Area Touch Target

- Avatar touch target: 44pt
- Multi-account (Avatar Group) touch target: extends to cover the group

### Content Area

Content area structure follows the standard Top Bar Content building block with locale-specific greeting strings.

### Scroll Behavior

Same as the standard Top Bar scroll behavior — height changes from 124px to 80px (V3).

### Skeleton State

The Top Bar supports a skeleton loading state for both:
- Single-account view
- Multi-account view

---

## Structure / Tokens

### Dimensions

| Property | Value |
|----------|-------|
| Full height (default) | 156px (status bar + content + safe area) |
| Content height | As per standard Top Bar |

### Spacing (Brazil)

| Property | Token |
|----------|-------|
| Padding left | `spacing.x4` (16px) |
| Padding right | `spacing.x4` (16px) |
| Padding top | `spacing.x4` (16px) |
| Padding bottom | `spacing.x4` (16px) |
| Gap: Avatar ↔ Content | `spacing.x3` (12px) |
| Gap: Content ↔ Trailing | `spacing.x3` (12px) |
| Gap between Actions | per V3 spec |

### Colors (Brazil)

| Element | Token |
|---------|-------|
| Background | Per geo-specific background image |
| Actions | Color tokens from V3 spec |
| Title | `color.content.on.color` |

---

## Accessibility

### Screen Readers (Brazil)

Greeting string: "Olá {name}." or "Olá {name}. Você é {tier}"

### Text Scaling

- Text increased limit consistent with V3 spec
- Component height should not change

---

## Examples

| Scenario | Description |
|----------|-------------|
| Single account, PF, no image | Icon avatar with greeting |
| Single account, PF, with image | Photo avatar with greeting |
| Multi-account, PF selected | Avatar Group showing 2 accounts |
| Multi-account, PJ selected | Avatar Group with PJ icon |
| Dark mode | Full dark mode rendering |
| Upsell variants | Tier upsell CTA visible |
