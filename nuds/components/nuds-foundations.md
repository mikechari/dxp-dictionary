# NuDS Foundations

> **File**: NuDS – Foundations · **Figma**: [Page 144:21](https://www.figma.com/design/p1lMAN21rmTs5PTcwSOzQo/NuDS-%E2%80%93-Foundations?node-id=144-21)

The foundational design tokens and principles for the NuDS (Nubank Design System). Covers Colors, Typography, Iconography, and Layout.

---

## Sections

| # | Section | Frame ID | Size | Content |
|---|---------|----------|------|---------|
| 1 | **Colors – Light Mode** | `147:3242` | 4592 × 9164px | Semantic tokens for PF, PJ, UV themes + Visualization palettes |
| 2 | **Colors – Dark Mode** | `392:2025` | 4592 × 9164px | Dark mode equivalents of all light mode tokens |
| 3 | **Typography** | `147:3149` | 1920 × 9500px | Complete type scale with semantic tokens |
| 4 | **Iconography** | `147:1159` | 1920 × 6290px | Icon system and grid specs |
| 5 | **Layout** | `147:982` | 1920 × 4602px | Spacing scale, grid system, border radii |

---

## Colors

### Color Token Organization

Semantic color tokens are organized by **customer segment**:

| Segment | Token Set |
|---------|-----------|
| **PF** (Pessoa Física) | Semantic Tokens — PF |
| **PJ** (Pessoa Jurídica) | Semantic Tokens — PJ |
| **UV** (Ultravioleta) | Semantic Tokens — UV |

Each segment has both **Light Mode** and **Dark Mode** variants.

### Visualization Colors

Specialized color palettes for data visualization:

| Category | Description |
|----------|-------------|
| **Single Data** | One-variable charts |
| **Multi Data** | Multi-variable charts |
| **Feedback** | Success/warning/error visualization |
| **Divergent (Red to Green)** | Bi-directional data |

---

## Typography

### Semantic Token Categories

The type system is organized into semantic categories, each with 4 variants:

| Category | Sizes Available | Variants per Size |
|----------|----------------|-------------------|
| **Titles** | XLarge, Large, Medium, Small, XSmall | — |
| **Subtitle** | Medium, Small | Default, Strong, Strong Link, Strong Strike |
| **Paragraph** | Medium, Small | Default, Strong, Strong Link, Strong Strike |
| **Label** | Medium, Small, XSmall, 2XSmall | Default, Strong, Strong Link, Strong Strike |

### Type Variants

| Variant | Usage |
|---------|-------|
| **Default** | Normal body text |
| **Strong** | Bold/emphasized text |
| **Strong Link** | Bold with underline (tappable) |
| **Strong Strike** | Bold with strikethrough (deprecated value) |

---

## Iconography

The icon system is grid-based. Icon frames use a **24×24px** base grid.

---

## Layout

### Spacing Scale

Based on a multiplier system: "In order to have a scalable system, we calculate and name our spacing values using the base unit as the multiplier."

### Breakpoints

| Breakpoint | Usage |
|-----------|-------|
| Small screens | 320pt – 767pt wide |

### Border Radii by Usage

| Component Type | Border Radius |
|---------------|---------------|
| Top Bar, Bottom Bar, Input Fields, List Rows | Standard |
| Badges | Small |
| Tooltip | Small |
| Cards, Sheets, Dialogs | Large |
| Buttons, Tabs, Tab Bar | Pill (jumbo) |

---

## Related Documents

- See `01-foundations.md` in `design-system-dictionary/` for the Magic App-specific token values extracted from the Handoff file
- See `nu-app/lib/tokens/nuds_tokens.dart` for Flutter token implementation
- See `screen-builder/src/app/globals.css` for web CSS variables
