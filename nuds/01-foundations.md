# Foundations — Design Tokens

> Source: [NuDS Magic App – Handoff (Figma)](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4016-2862) + `nu-app/lib/tokens/nuds_tokens.dart`

Design tokens are the smallest pieces of the design system — named values for colors, spacing, typography, border radii, and elevation that ensure consistency across all platforms.

---

## Colors

### Primary & Accent

| Token | Hex | Usage |
|-------|-----|-------|
| `accentPrimary` | `#820AD1` | Nu purple — primary brand accent |
| `surfaceAccentPrimary` | `#820AD1` | Surface accent on interactive elements |
| `card01` | `#820AD1` | Card gradient start |
| `card02` | `#AA68FF` | Card gradient end |

### Content (Text)

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `contentDefault` | `#1F0230` | Primary text color |
| `contentSubtle` | `#1F0230` @ 62% opacity | Secondary text, descriptions |
| `contentDisabled` | `#1F0230` @ 30% opacity | Disabled state text |
| `contentOnColor` | `#FFFFFF` | Text on colored backgrounds |
| `contentAccentPrimary` | `#652590` | Accent-colored text |
| `color.content.on.color` (Figma var) | `#FFFFFF` | On-color content |
| `color.content.disabled.on.inverse` (Figma var) | `#FFFFFF` @ 48% opacity | Disabled on inverse |

### Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `surfaceDefault` | `#FFFFFF` | Default surface (white) |
| `surfaceSubtle` | `#F8F6F8` | Subtle surface (light grey) |
| `surfaceDisabled` | `#F0EEF1` | Disabled surface |
| `surfaceSubtleOnSubtle` | `#E3E0E5` | Nested subtle surface |
| `surfaceStrong` | `#1F002F` | Strong/dark surface |

### Backgrounds

| Token | Hex | Usage |
|-------|-----|-------|
| `backgroundDefault` | `#FFFFFF` | Default background |
| `backgroundSubtle` | `#EDEBEE` | Subtle background |

### Borders

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `borderDefault` | `#1F0230` @ 8% opacity | Default border color |
| `borderStrong` | `#766380` | Strong border emphasis |

### Feedback Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `feedbackSuccess` | `#0C7A3A` | Success state |
| `feedbackCritical` | `#D01D1C` | Error / critical state |
| `feedbackAttention` | `#AF4D0E` | Warning / attention state |
| `surfaceFeedbackSuccessStrong` | `#0C7A3A` | Success surface (strong) |
| `surfaceFeedbackCriticalStrong` | `#D01D1C` | Critical surface (strong) |
| `color.content.feedback.success.on.inverse` (Figma var) | `#57CE7F` | Success on inverse/dark |

### Decorative Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `decorative03` | `#C41397` | Decorative pink |
| `decorative05` | `#3E62D0` | Decorative blue |
| `surfaceDecorative05Subtle` | `#EBEFFC` | Decorative blue surface |

### Web Editor Colors (screen-builder)

These tokens are specific to the editor chrome and are **not** part of NuDS:

| CSS Variable | Hex | Usage |
|--------------|-----|-------|
| `--editor-bg` | `#0D0D0D` | Editor background |
| `--editor-surface` | `#1A1A1A` | Editor panel surface |
| `--editor-surface-hover` | `#242424` | Surface hover state |
| `--editor-border` | `#2A2A2A` | Editor border |
| `--editor-border-hover` | `#3A3A3A` | Border hover state |
| `--editor-text` | `#E5E5E5` | Editor text |
| `--editor-text-muted` | `#888888` | Muted editor text |
| `--editor-accent` | `#8B5CF6` | Editor accent |
| `--editor-accent-hover` | `#7C3AED` | Editor accent hover |

### Web NuDS Preview Colors (CSS Variables)

Scoped under `.nuds-preview` class:

| CSS Variable | Value | Usage |
|--------------|-------|-------|
| `--nuds-surface-default` | `#FFFFFF` | Preview surface |
| `--nuds-surface-subtle` | `#F4F2F5` | Preview subtle surface |
| `--nuds-surface-accent-primary` | `#714F8F` | Preview accent surface |
| `--nuds-surface-strong` | `#1F002F` | Preview strong surface |
| `--nuds-content-default` | `#1F002F` | Preview text |
| `--nuds-content-subtle` | `rgba(31,0,47,0.6)` | Preview secondary text |
| `--nuds-content-on-color` | `#FFFFFF` | Preview on-color text |
| `--nuds-content-accent-primary` | `#652590` | Preview accent text |
| `--nuds-content-disabled` | `rgba(31,0,47,0.25)` | Preview disabled text |
| `--nuds-border-default` | `rgba(31,0,47,0.1)` | Preview border |
| `--nuds-border-strong` | `#766380` | Preview strong border |

---

## Spacing

NuDS uses a **4px base scale** for spacing values:

| Token | Value | Pixels |
|-------|-------|--------|
| `spacingZero` | `0` | 0px |
| `spacingHalf` | `2` | 2px |
| `spacingX1` | `4` | 4px |
| `spacingX2` | `8` | 8px |
| `spacingX3` | `12` | 12px |
| `spacingX4` | `16` | 16px |
| `spacingX6` | `24` | 24px |
| `spacingX8` | `32` | 32px |
| `spacingX10` | `40` | 40px |
| `spacingX12` | `48` | 48px |

### Rules

- IMPORTANT: Always use spacing tokens; never use arbitrary pixel values for padding/margin
- The scale follows `4 * N` progression (with the exception of `spacingHalf` = 2px)
- Gaps between `X4` and `X6`, and between `X6` and `X8` are intentional — there are no `X5` or `X7` values

---

## Typography

### Font Families (from Figma variables)

| Token | Value |
|-------|-------|
| `Font Family/Display` | Nu Sans Display |
| `Font Family/Text` | Nu Sans Text |

Web fallback stack: `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`

### Type Scale

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `titleSmall` | 24px | 500 (Medium) | 1.2 | Small titles |
| `titleXSmall` | 20px | 500 (Medium) | 1.2 | Extra small titles |
| `subtitleMediumStrong` | 18px | 600 (Semibold) | 1.3 | Strong subtitles |
| `paragraphMediumDefault` | 16px | 400 (Regular) | 1.5 | Body text |
| `labelSmallDefault` | 14px | 400 (Regular) | 1.3 | Default labels |
| `labelSmallStrong` | 14px | 600 (Semibold) | 1.3 | Strong labels, buttons |
| `labelXSmallStrong` | 12px | 600 (Semibold) | 1.3 | Caps labels (1px tracking) |
| `label2XSmallDefault` | 10px | 400 (Regular) | 1.3 | Extra small labels |

### Figma-Specific Typography

| Token | Specification |
|-------|---------------|
| `[Magic] Title/Medium` | Nu Sans Display, Medium, 28px, weight 500, line-height 1.2, letter-spacing 0 |

### Rules

- Titles use the **Display** font family (Nu Sans Display), body text uses the **Text** family (Nu Sans Text)
- Button text uses `labelSmallStrong` (14px, Semibold)
- Line heights are unitless ratios: `1.2` for display, `1.3` for labels, `1.5` for body
- `labelXSmallStrong` includes `1px` letter spacing for all-caps usage

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radiusMedium` | `8px` | Small cards, inputs |
| `radiusLarge` | `16px` | Standard cards |
| `radiusXLarge` | `24px` | Large cards, sheets, pills |
| `radiusJumbo` | `64px` | Fully rounded elements |

Figma variable: `border.radius.geometry.xlarge` = `24`

### Rules

- Buttons use `24px` radius (pill shape)
- Cards typically use `radiusLarge` (16px) or `radiusXLarge` (24px)
- Input fields use `radiusMedium` (8px)

---

## Elevation

### Default Elevation

```
Shadow 1: color #1F002F @ 2% opacity, offset (0, 0), blur 0, spread 1
Shadow 2: color #1F002F @ 5% opacity, offset (0, 1), blur 0
```

### Rules

- NuDS uses subtle dual-shadow elevation rather than large blur values
- Cards apply `elevationDefault` for depth differentiation
- Avoid adding custom shadows — use the elevation token

---

## Component Sizes

| Token | Width | Height | Usage |
|-------|-------|--------|-------|
| `widget2x2Width` | 165.5px | — | 2x2 widget grid |
| `widget2x2Height` | — | 165.5px | 2x2 widget grid |

### Phone Frame Dimensions

| Token | Value |
|-------|-------|
| Phone width | 390px |
| Phone height | 844px |
| Safe area top | 44px |
| Safe area bottom | 34px |

---

## Token Cross-Reference

| Figma Variable | Flutter Token (`NuDSTokens`) | CSS Variable |
|----------------|------------------------------|--------------|
| `color.content.on.color` | `contentOnColor` | `--nuds-content-on-color` |
| `border.radius.geometry.xlarge` | `radiusXLarge` | — |
| `Font Family/Display` | TextStyle family | `font-family: Nu Sans Display` |
| `Font Family/Text` | TextStyle family | `font-family: Nu Sans Text` |
