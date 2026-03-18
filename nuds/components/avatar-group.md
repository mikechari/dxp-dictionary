# Avatar Group

> **Library**: Core (v3) · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 4012:99](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4012-99)

The Avatar Group combines multiple Avatar instances into a single overlapping row. Used to represent multi-account scenarios, shared participants, or group membership.

---

## Overview

Built using Avatar as a base component, the Avatar Group supports 2–8 avatars in a horizontal or diagonal layout.

| Count | Displayed |
|-------|-----------|
| 2 | Two Avatars |
| 3 | Three Avatars |
| 4 | Four Avatars |
| 5 | Five Avatars |
| 6 | Six Avatars |
| 7 | Seven Avatars |
| 8 | Eight Avatars |

The Avatar Group has all Avatar variants: Icon, Initials, Image, Logo & Flags.

---

## Sub-components

| # | Frame | Description |
|---|-------|-------------|
| 1 | `4012:2146` (x=0) | **Avatar Group** — main handoff (8361px) |
| 2 | `22570:14034` (x=1386) | **Avatar Group – Update** — updated specs (1380px) |

---

## Properties

### Avatar Variants
All Avatar variants (Icon, Initials, Image, Logo, Flags) are available within the group.

### Border
To ensure contrast between Avatars, avatars in a group receive a **border** between them.

### Sizes

| Size | Avatar Used | Avatar Size |
|------|-------------|-------------|
| **XSmall** | Avatar XSmall | 24px |
| **Small** | Avatar Small | 32px |
| **Medium** | Avatar Medium | 40px |

> It is possible that Avatar Group for Large size will be added in the future.

### Avatars Number
An Avatar Group can have between **2 and 8** Avatars. The quantity range is the same for all sizes.

---

## Behavior

### Disabled
Inherits the Avatar's Disabled state. All avatars in the group become visually muted.

### Skeleton
Uses the default Skeleton Avatar for loading states. Each avatar placeholder shows the skeleton animation.

---

## Structure / Tokens — Horizontal

### Dimensions — XSmall (24px avatars)

| Count | Width | Height |
|-------|-------|--------|
| 2 | 44px | 24px |
| 3 | 64px | 24px |
| 4 | 84px | 24px |
| 5 | 104px | 24px |
| 6 | 124px | 24px |
| 7 | 144px | 24px |
| 8 | 164px | 24px |

### Dimensions — Small (32px avatars)

| Count | Width | Height |
|-------|-------|--------|
| 2 | 56px | 32px |
| 3 | 80px | 32px |
| 4 | 104px | 32px |
| 5 | 144px | 32px |
| 6 | 172px | 32px |
| 7 | 200px | 32px |
| 8 | 228px | 32px |

### Dimensions — Medium (40px avatars)

| Count | Width | Height |
|-------|-------|--------|
| 2 | 72px | 40px |
| 3 | 104px | 40px |
| 4 | 136px | 40px |
| 5 | 168px | 40px |
| 6 | 200px | 40px |
| 7 | 232px | 40px |
| 8 | 264px | 40px |

### Spacing Between Avatars

| Size | Overlap Offset | Token |
|------|---------------|-------|
| XSmall | `spacing.x1` (4px) positioned left | Same for 2–8 avatars |
| Small | `spacing.x2` (8px) positioned left | Same for 2–8 avatars |
| Medium | `spacing.x2` (8px) positioned left | Same for 2–8 avatars |

**Stacking order**: First avatar on top.

---

## Structure / Tokens — Diagonal

### Avatar Group — Medium (Diagonal)

Uses Avatar XSmall (24px) as part of the diagonal group layout.

### Avatar Group — Small (Diagonal)

Uses a specific internal size (20px) as part of the group. Icon size and text size follow the same values as XSmall Avatar — no adjustments needed.

### Avatar Group — Dimensions (Diagonal)

| Size | Dimension |
|------|-----------|
| Medium | 40px |
| Small | 32px |

---

## Layout Variants (Update)

> From frame `22570:14034` "Avatar Group – Update"

The Avatar Group supports two layout orientations:

| Layout | Description | Instance Size |
|--------|-------------|---------------|
| **Carousel** | Avatars arranged in a horizontal scrollable row | 112 × 64px |
| **Grid** | Avatars arranged in a grid layout | 112 × 64px |

Both layouts use the same Avatar Group component but change the arrangement of avatars within the container.

---

## Accessibility

Inherits accessibility from the parent Avatar component. The group is announced as a single semantic unit.

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | `AvatarGroup` widget | `NudsAvatarGroup` |
| Type string | `avatarGroup` | `avatarGroup` in `COMPONENT_REGISTRY` |
| Category | Media | Media |
| File | — | `screen-builder/src/components/preview/nuds/NudsAvatarGroup.tsx` |
