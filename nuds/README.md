# NuDS Magic App — Design System Dictionary

> Extracted from [NuDS Magic App – Handoff (Figma)](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4016-2862)

This directory contains the complete design system rules for the **NuDS Magic App** project, documenting tokens, components, styling conventions, and the handoff process between Design and Engineering.

## What is NuDS?

NuDS (Nubank Design System) is the design system that powers the Magic App and other Nubank products. It defines a consistent visual language through design tokens, reusable components, and interaction patterns.

## Documents

| File | Description |
|------|-------------|
| [01-foundations.md](./01-foundations.md) | Design tokens — colors, spacing, typography, border radii, and elevation |
| [02-components.md](./02-components.md) | Complete NuDS component catalog organized by category |
| [03-handoff-process.md](./03-handoff-process.md) | Design-to-engineering handoff workflow and status definitions |
| [04-styling-rules.md](./04-styling-rules.md) | Platform-specific styling conventions and implementation rules |
| [05-libraries.md](./05-libraries.md) | Library organization — Core (v3), First Level, and Private Banker |
| [06-component-status.md](./06-component-status.md) | Master tracking of all 52 components: Figma V3, Handoff, and Coded status |

## Component Dictionary

Detailed specification sheets extracted from the Figma handoff pages:

### Actions

| Component | Library | Description |
|-----------|---------|-------------|
| [Button](./components/button.md) | Core | 4 variants (primary/secondary/ghost/destructive), V2+V3 API, compact mode |
| [Button Link](./components/button-link.md) | Core | Underlined text link for secondary actions |
| [Icon Action](./components/icon-action.md) | Core | Icon + optional label for toolbar/header actions (48px touch target) |

### Inputs

| Component | Library | Description |
|-----------|---------|-------------|
| [Input Text](./components/input-text.md) | Core | Text field with label, placeholder, error/helper text |
| [Input Password](./components/input-password.md) | Core | Password field with visibility toggle |
| [Pin Code](./components/input-pin.md) | Core | Multi-box PIN entry (configurable length) |
| [Search Bar](./components/search-bar.md) | Core | Pill-shaped search input with icon |

### Feedback

| Component | Library | Description |
|-----------|---------|-------------|
| [Notification](./components/notification.md) | Core | In-app banner with 4 semantic variants and left border |
| [Bottom Sheet](./components/bottom-sheet.md) | Core / First Level | Modal sheet from bottom with drag handle |
| [Dialog](./components/dialog.md) | Core | Centered modal with scrim overlay |
| [Snackbar / Toast](./components/snackbar.md) | Core | Transient notification bar with semantic colors |
| [Callout Box](./components/callout-box.md) | Core | Highlighted info/warning container |
| [Tooltip](./components/tooltip.md) | Core | Contextual popup above target element |

### Lists

| Component | Library | Description |
|-----------|---------|-------------|
| [List Row](./components/list-row.md) | Core | Single list item with leading icon, labels, trailing chevron |
| [List Section](./components/list-section.md) | Core | Grouped list container with optional title |
| [Section Title](./components/section-title.md) | Core | Section heading with optional action link |

### Media & Indicators

| Component | Library | Description |
|-----------|---------|-------------|
| [Badge](./components/badge.md) | Core | Small pill label for status/counts (6 color variants) |
| [Tag](./components/tag.md) | Core | Categorization label with outlined variant |
| [Divider](./components/divider.md) | Core | Horizontal 1px separator line |
| [Linear Progress Bar](./components/linear-progress-bar.md) | Core | Horizontal progress indicator (0–1) |
| [Loading Indicator](./components/loading-indicator.md) | Core | Circular spinner |
| [Text Link](./components/text-link.md) | Core | Inline underlined link |
| [Info Card](./components/info-card.md) | Core | Informational card with icon and description |

### Selection Controls

| Component | Library | Description |
|-----------|---------|-------------|
| [Toggle / Checkbox / Radio](./components/selection-controls.md) | Core | Three selection controls documented together |
| [Segmented Control](./components/segmented-control.md) | Core | Tab-like mutually exclusive selector |
| [Slider](./components/slider.md) | Core | Range slider with thumb |

### Navigation

| Component | Library | Description |
|-----------|---------|-------------|
| [Bottom Bar](./components/bottom-bar.md) | Core | Fixed bottom action bar for checkout flows |
| [Tab Bar](./components/tab-bar.md) | Core | Bottom tab navigation with icons and labels |
| [Nav Bar](./components/nav-bar.md) | First Level | Bottom nav with Home, Views panel, Assistant |
| [Top Bar — 1st Level](./components/top-bar.md) | First Level | Header with Avatar, greeting, tier, actions (V2) |
| [Top Bar — V3](./components/top-bar-v3.md) | First Level | V3 with Pull to Refresh and illustrated background |

### Widgets

| Component | Library | Description |
|-----------|---------|-------------|
| [Widget 2x2](./components/widget-2x2.md) | First Level | Square 165.5px grid widget with icon/overline/title |
| [Widget 4xN](./components/widget-4xn.md) | First Level | Full-width variable height widget with optional background image |
| [Avatar](./components/avatar.md) | Core | User identity — 6 sizes (24px–343px), 5 variants |
| [Avatar Badge](./components/avatar-badge.md) | Core | 20×20px overlay badge on Avatar |

### Building Blocks (Top Bar)

| Component | Library | Description |
|-----------|---------|-------------|
| [Top Bar — Leading](./components/top-bar-leading.md) | First Level | Avatar / Avatar Group slot |
| [Top Bar — Content](./components/top-bar-content.md) | First Level | Greeting + tier info + upsell |
| [Top Bar — Trailing](./components/top-bar-trailing.md) | First Level | Up to 3 Icon Actions |
| [Top Bar — Geo (Brazil)](./components/top-bar-geo.md) | First Level | Brazil-specific configs |

## Libraries Overview

Elements in the design system are categorized into three libraries:

- **Core (v3)** — Library with core app elements, personalized for Magic's look and feel
- **First Level** — Library for global elements on the App's First Level
- **Private Banker** — Specific library for core elements used to represent AIPB (Lila)

## Source of Truth

- **Design**: [NuDS Magic App – Handoff (Figma)](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4016-2862)
- **Flutter tokens**: `nu-app/lib/tokens/nuds_tokens.dart`
- **Web tokens (screen-builder)**: `screen-builder/src/app/globals.css` + `screen-builder/tailwind.config.ts`
- **Web tokens (screen-dictionary)**: `screen-dictionary/web/tailwind.config.js`
- **Component registry**: `screen-builder/src/components/preview/nuds/index.ts`
