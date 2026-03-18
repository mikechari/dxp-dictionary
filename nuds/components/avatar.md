# Avatar

> **Library**: Core (v3) · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:2](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-2)

The Avatar component represents a user's identity through an image, initials, or icon. It is one of the most foundational NuDS components and is used extensively across all levels of the Magic App.

---

## Overview

The Avatar has five variants:

| Variant | Description |
|---------|-------------|
| **Icon** | Displays a system icon (default fallback when no profile data is available) |
| **Initials** | Shows the user's initials (fallback when no profile image exists) |
| **Image** | Displays the user's profile photo with an overlay for contrast |
| **Logo** | Renders a brand/company logo |
| **Flag** | Displays a country flag |

> In code, Logo and Flag are both represented by the **Image** variant, which accepts a Rosetta key for images, logos, or flags.

---

## Sizes

| Size | Dimensions | Icon Token | Initials Font | Border Radius |
|------|-----------|------------|---------------|---------------|
| **XSmall** | 24 × 24px | `icon.size.small` | `font.label.2xsmall.strong` | `radius.jumbo` |
| **Small** | 32 × 32px | `icon.size.medium` | `font.label.small.strong` | `radius.jumbo` |
| **Medium** | 40 × 40px | `icon.size.medium` | `font.label.medium.strong` | `radius.jumbo` |
| **Large** | 64 × 64px | `icon.size.medium` | `font.title.xsmall` | `radius.jumbo` |
| **XLarge** | 120 × 120px | `icon.size.large` (32px) | — | `radius.jumbo` |
| **2XLarge** | 343 × 343px | `icon.size.large` (32px) | — | `radius.large` |

### Magic-specific changes from NuDS v2
- XSmall (24px) — new size added
- Medium — size changed to 40px
- Large — size changed to 64px

---

## Sub-components

### Avatar Badge

A badge overlay positioned on the Avatar. Only available on **Medium** and **Large** sizes.

| Size | Badge Position (alignment) |
|------|---------------------------|
| Medium | `x: 0.8, y: -0.8` |
| Large | `x: 0.6875, y: -0.6875` |

**Variants**: Icon, Initials, Image.

### Notification Badge / Dot

A small notification indicator. Available on **Small**, **Medium**, and **Large** sizes.

| Size | Alignment |
|------|-----------|
| Medium | `x: 0.8, y: 0.8` |
| Large | `x: 0.6875, y: 0.6875` |

**Notification Badge with Label**: Only available on **Medium** and **Large** sizes.

**Notification Badge without Label**: Available on **Small**, **Medium**, and **Large** sizes.

### On Subtle

When used on a subtle surface, the Avatar renders with an alternate background treatment. Available on **Small**, **Medium**, and **Large** sizes.

---

## Properties

| Property | Type | Description |
|----------|------|-------------|
| `variant` | `icon` \| `initials` \| `image` \| `logo` \| `flag` | Visual variant |
| `size` | `xsmall` \| `small` \| `medium` \| `large` \| `xlarge` \| `2xlarge` | Size of the avatar |
| `imageUrl` | `string?` | Rosetta key or image URL (Image/Logo/Flag variants) |
| `initials` | `string?` | 1-2 character initials (Initials variant) |
| `icon` | `string?` | Icon name (Icon variant, default: `nuds_v2_icon.user`) |
| `disabled` | `boolean` | Disabled state |
| `skeleton` | `boolean` | Skeleton loading state |
| `onSubtle` | `boolean` | Render on subtle surface |
| `badgeEnabled` | `boolean` | Show Avatar Badge |
| `notificationBadge` | `boolean` | Show Notification Badge |
| `notificationDot` | `boolean` | Show Notification Dot |

---

## Color Tokens

### Default Initials Variants

| Type | Token |
|------|-------|
| Accent foreground | `color.content.accent.primary` |
| Accent background | `color.surface.accent.primary.subtle` |
| Success foreground | `color.content.feedback.success` |
| Success background | `color.surface.feedback.success` |
| Attention foreground | `color.content.feedback.attention` |
| Attention background | `color.surface.feedback.attention` |
| Critical foreground | `color.content.feedback.critical` |
| Critical background | `color.surface.feedback.critical` |
| Neutral foreground | `color.content.default` |
| Neutral background | `color.surface.subtle` |

### States

| State | Foreground | Background |
|-------|-----------|------------|
| Default | per variant type | per variant type |
| Disabled | `color.content.disabled` | `color.surface.disabled` |

---

## Image Overlay

An overlay must be applied to the **Image** variant to improve contrast. This applies to all Avatar sizes (XSmall through 2XLarge). The overlay property cannot be customized.

---

## Profile Template Props (XLarge & 2XLarge)

Additional properties for the Profile screen use case:

### XLarge (120px)
- **Icon Action**: Attach an Icon Action button (camera/edit) overlaid on the avatar
- **Icon Action Position**: Same as Avatar Badge positioning
- **Border Radius**: `radius.jumbo`

### 2XLarge (343px)
- **Icon Action**: Attach an Icon Action button overlaid on the avatar
- **Icon Action Position**: padding `spacing.x4`
- **Border Radius**: `radius.large`
- **Backend fallback**: When customer name is not available, display user icon (`nuds_v2_icon.user`, `icon.size.large` = 32px)

---

## Behavior

### Disabled State

| Property | Token |
|----------|-------|
| Surface | `surface.disabled` |
| Content | `content.disabled` |

The entire Avatar becomes visually muted. All interactive properties are disabled.

### Skeleton State

Placeholder loading state. Implementation follows the existing NuDS skeleton pattern — check current implementation for animation specs.

---

## Accessibility

### Screen Readers
- Avatar image content should be **excluded from screen reader focus** — it is decorative
- Screen reader focus should be on the parent container (e.g., list row or card) that provides semantic context

### Text Scaling
- Initials variant text follows the text scaling guidelines
- Text increased limit: 1.3x
- The component height should not change regardless of text scaling

---

## Platform Mapping

| Property | Flutter (`NuDSTokens`) | Web (screen-builder) |
|----------|----------------------|---------------------|
| Component | `NudsAvatar` | `screen-builder/src/components/preview/nuds/NudsAvatar.tsx` |
| Type string | `avatar` | `avatar` in `COMPONENT_REGISTRY` |
| Category | Media | Media |
