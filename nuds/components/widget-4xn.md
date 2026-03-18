# Widget 4xN

> **Library**: First Level · **Status**: Ready for dev · **Type string**: `widget4xN` · **File**: `NudsWidget4xN.tsx` · **Figma**: [Page 8546:32487](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=8546-32487)

A Widget surfaces a brief amount of relevant information or functionality from the app, allowing customers to quickly view and interact with important content at a glance. Widgets are primary entry points for products, designed around JTBD and supporting both single and multi product experiences.

---

## Variants Overview

The Widget 4xN has **7 distinct handoff variants**, each with its own anatomy, behavior, tokens, and accessibility specs:

| # | Variant | Frame ID | Description |
|---|---------|----------|-------------|
| 1 | [**Base**](#base) | `8546:32488` | Foundation structure shared by all variants |
| 2 | [**Default**](#default) | `9157:37170` | Standard widget with trailing action and content area |
| 3 | [**Determinate**](#determinate) | `9157:39427` | Widget with progress bar (determinate percentage) |
| 4 | [**Stepped**](#stepped) | `9181:40997` | Widget with stepped progress indicator |
| 5 | [**List**](#list) | `10706:4086` | Widget displaying a list of items |
| 6 | [**NBA (Next Best Action)**](#nba--next-best-action) | `10728:13424` | Promotional widget for upsell/cross-sell |
| 7 | [**Offer Banner**](#offer-banner) | `23691:87800` | Widget with embedded offer banner section |

---

## Common Specs (All Variants)

| Property | Value |
|----------|-------|
| Width | full-width (343px in 375px container) |
| Border radius | 24px (`radius.xlarge`) |
| Background | `#FFFFFF` (surface default) or custom |
| Shadow | `0 1px 0 0 #0000000A` (elevation default) |
| Font family | Inter, -apple-system, sans-serif |

### Common Structure

```
Widget 4xN
├── Wrapper (343px wide)
│   ├── Top (content area)
│   │   └── Wrapper (padding: 20px)
│   │       ├── Trailing (optional action icon/badge)
│   │       └── Content (overline, title, subtitle, description)
│   ├── Middle (optional: progress bar, divider)
│   └── Bottom (optional: buttons, offer banner)
```

### Common Spacing

| Property | Token |
|----------|-------|
| Padding top | `spacing.x5` (20px) |
| Padding bottom | `spacing.x5` (20px) |
| Padding left | `spacing.x5` (20px) |
| Padding right | `spacing.x5` (20px) |
| Gap (trailing ↔ content) | `spacing.x3` (12px) |
| Gap (content ↔ middle) | `spacing.x3` (12px) |
| Bottom section padding | `spacing.x3` (12px) |

### Common Typography

| Element | Token |
|---------|-------|
| Overline | 12px, weight 400, `#1F002F99` |
| Title | 16px, weight 600, line-height 1.3, `#1F002F` |
| Subtitle | 14px, weight 400, `#1F002F99` |
| Description | 14px, weight 400, line-height 1.5, `#1F002F99` |

---

## Base

> Frame: `8546:32488` · Height: 5608px

The base variant defines the foundational widget structure that all other variants inherit.

### Anatomy

The widget follows a container model with three zones: Top, Middle, Bottom. The Top zone is always present; Middle and Bottom are optional per variant.

### Behavior

- **Tap**: The entire widget is tappable. Touch target covers the full widget area (343×height).
- **Expanded tap**: Secondary actions within the widget (e.g., buttons in Bottom zone) have individual touch targets.
- **Multi-action**: When the widget contains multiple tappable elements, each receives its own gesture handler.

### Tokens

| Property | Value |
|----------|-------|
| Width | 343px (screen width − 2 × 16px margin) |
| Min height | Varies by variant |
| Border radius | 24px |
| Touch target (widget) | Full area |
| Touch target (actions) | 48×48px |

### Accessibility

- Screen readers announce the widget as a grouped element
- Text scaling is supported up to the platform limit
- Component height should not change with text scaling

---

## Default

> Frame: `9157:37170` · Height: 8463px

The standard content widget. Displays an overline, title, and optional trailing action.

### Anatomy

```
Default Widget (343 × ~95–163px)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (icon/badge, 40px, top-right)
│       └── Content
│           ├── Overline
│           └── Title
```

### Behavior

- **Collapsed state** (95px height): Shows minimal info
- **Expanded state** (163px height): Shows full content with actions
- Touch target: entire widget area

### Tokens

- Collapsed height: ~95px
- Expanded height: ~163px
- Bottom action divider: 16px height separator

### Examples

8 example configurations shown in Figma across collapsed/expanded states with various content combinations.

### Accessibility

- Text scaling: supports up to 190% with layout adjustments
- When `isTextScaleFactorHigh` is true and text overflows, actions stack vertically
- Horizontal orientation is default; switches to stacked vertical when content overflows at high text scale

---

## Determinate

> Frame: `9157:39427` · Height: 5188px

Widget with a determinate linear progress bar showing completion percentage.

### Anatomy

```
Determinate Widget (343 × ~178–226px)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (icon/badge)
│       └── Content (overline, title, amount)
├── Middle
│   └── Progress Bar (linear, determinate)
│       ├── Label text
│       └── Linear Progress Bar
```

### Behavior

- Collapsed: progress bar hidden
- Expanded: progress bar and label visible
- Progress bar shows determinate value (0–100%)

### Tokens

| Property | Value |
|----------|-------|
| Progress bar height | per Linear Progress Bar spec |
| Progress label | Label below progress bar |
| Progress track | `#1F002F1A` |
| Progress fill | `#652590` |

### Accessibility

- Screen readers announce progress percentage
- Text scaling supported; progress bar adapts

---

## Stepped

> Frame: `9181:40997` · Height: 5296px

Widget with a stepped progress indicator showing discrete steps.

### Anatomy

```
Stepped Widget (343 × ~121–169px)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (icon/badge)
│       └── Content (overline, title)
├── Middle
│   └── Stepped Progress Bar
```

### Behavior

- Shows discrete step completion (e.g., 3 of 5)
- Collapsed/expanded states similar to Default
- Steps visually indicated with filled/unfilled segments

### Accessibility

- Steps announced as "step X of Y"
- Text scaling supported

---

## List

> Frame: `10706:4086` · Height: 7080px

Widget displaying a scrollable list of items. Used for transaction summaries, recent activity, etc.

### Anatomy

```
List Widget (343 × variable)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (icon/badge)
│       └── Content (title, section header)
├── Middle
│   └── List items
│       ├── List Row 1
│       ├── List Row 2
│       └── ... (scrollable)
```

### Behavior

- List items are individually tappable
- Content overflow handled with scroll
- Touch targets per list item: full row width × row height
- Widget has a maximum visible height; excess scrolls

### Tokens

- List row height: per List Row component spec
- Dividers between items: 1px, `#1F002F1A`

### Examples

Multiple configurations with different amounts of list items and data types.

### Accessibility

- Each list item is focusable independently
- Screen reader announces list semantics

---

## NBA – Next Best Action

> Frame: `10728:13424` · Height: 8170px

Promotional widget for upsell and cross-sell actions. Displays a product offering with call-to-action buttons.

### Anatomy

```
NBA Widget (343 × variable)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (icon/close action)
│       └── Content (overline, title, description)
├── Bottom
│   └── Buttons area
│       ├── Primary Button (full-width, compact)
│       └── Secondary Button (optional)
```

### Behavior

- Primary action button (CTA) is the main interaction
- Close/dismiss action on trailing icon
- Can contain 1 or 2 action buttons stacked vertically
- Button area padding: 12px horizontal

### Tokens

| Property | Value |
|----------|-------|
| Button height | 36px (compact) |
| Button width | 319px (full width minus padding) |
| Button radius | 24px |
| Gap between buttons | 8px |
| Bottom section padding | 12px |

### Examples

Various NBA configurations with different product types and CTA labels.

### Accessibility

- CTA buttons have individual focus
- Dismiss action has aria-label
- Text scaling: at 190%, buttons stack vertically if needed

---

## Offer Banner

> Frame: `23691:87800` · Height: 4419px

Widget with an embedded offer/promotional banner at the bottom. Combines content with a visual offer card.

### Anatomy

```
Offer Banner Widget (343 × ~185–369px)
├── Top
│   └── Wrapper (padding: 20px)
│       ├── Trailing (40×40px action icon)
│       └── Content (overline, title)
├── Middle (optional)
│   └── Progress Bar with label
├── Bottom
│   └── Offer Banner Wrapper (319 × ~117–121px)
│       └── BB / Widget 4xN / Offer Banner
```

### Properties

4 size configurations shown:
- Small: 187.5 × 93px
- Medium: 187.5 × 106px
- Large: 187.5 × 119px
- Extra Large: 187.5 × 167px

### Behavior

- Offer Banner is tappable independently from the widget
- The banner image/content area acts as a separate navigation target
- Progress bar section (Middle) is optional
- Separator line between sections: 4px height

### Tokens

| Property | Value |
|----------|-------|
| Offer banner width | 319px |
| Offer banner height | variable (68–121px) |
| Separator height | 4px |
| Bottom padding | 12px |

### Accessibility

- Screen reader groups: 
  1. Widget container (full area)
  1.1. Content section (overline + title)
  1.2. Offer banner area
  1.2.1. Offer action (trailing icon within banner)
- Trailing action icon excluded from primary reading flow
- Text scaling: at high scale factors, content truncates; widget height does not change

---

## Properties (Common)

| Prop | Type | Description |
|------|------|-------------|
| `overline` | `string` | Small label above title |
| `title` | `string` | Main heading |
| `subtitle` | `string` | Secondary text |
| `description` | `string` | Body text |
| `backgroundColor` | `string` | Custom background (default: `#FFFFFF`) |
| `backgroundImage` | `string` | Background image URL (with gradient overlay) |
| `borderRadius` | `number` | Custom radius (default: 24) |
| `padding` | `object` | Custom padding `{top, bottom, left, right}` |
| `icon` | `string` | Trailing icon name |
| `progress` | `number` | Progress value 0–1 (Determinate/Stepped) |
| `items` | `array` | List items (List variant) |
| `buttons` | `array` | Action buttons (NBA variant) |
| `offerBanner` | `object` | Offer banner config (Offer Banner variant) |

---

---

## Building Blocks

> **Figma**: [Page 8981:13967](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=8981-13967)

The Widget 4xN is assembled from **11 reusable building blocks**. Each block is documented as an independent handoff with its own properties, tokens, and accessibility specs.

### Block Index

| # | Building Block | Frame ID | Position | Description |
|---|---------------|----------|----------|-------------|
| 1 | **Title** | `8990:10858` | x=0 | Title text with configurable size and line limits |
| 2 | **Content Group** | `8992:10116` | x=1380 | Overline + Performance Indicator + Description + Title |
| 3 | **Content Group** (v2) | `21132:69265` | x=14446 | Updated content group variant |
| 4 | **Trailing** | `8992:12031` | x=2760 | Trailing action icon/badge in top-right |
| 5 | **Linear Progress Bar – Stepped** | `9157:36845` | x=4140 | Stepped progress indicator with segments |
| 6 | **Linear Progress Bar – Determinate** | `9157:40338` | x=5520 | Determinate progress bar with percentage |
| 7 | **List Row Actionable** | `10487:53493` | x=6900 | Tappable list row with leading/trailing slots |
| 8 | **List Row Actionable** (v2) | `21132:67620` | x=15840 | Updated list row variant |
| 9 | **List** | `10518:103134` | x=8280 | Container for multiple list rows |
| 10 | **Button Group** | `11059:18988` | x=9660 | Action buttons area (1–2 buttons, horizontal/vertical) |
| 11 | **Offer Banner** | `21726:7308` | x=10980 | Promotional banner section at bottom |

---

### Title Block

The Title building block handles the main heading text within the widget. It is shared across Default, Actionable, and Read-Only widget modes.

**Variants:**

| Variant | Description | Example |
|---------|-------------|---------|
| Single line | Short title, one line | "Title" |
| Two lines | Longer title wrapping to 2 lines | "Title with longer text" |
| With amount | Large currency display | "$750.47" |
| Amount + subtitle | Amount with secondary value | "$9,999,999.99" |

**Typography tokens:**

| Element | Token |
|---------|-------|
| Title (default) | `font.label.medium.strong` (16px, 600) |
| Title (large) | `font.title.xsmall` (20px, 500) |
| Amount | `font.title.small` (24px, 500) |
| Amount subtitle | `font.label.small.default` (14px, 400) |

**Text constraints:** Max lines configurable (1 or 2), overflow ellipsis.

---

### Content Group Block

Groups the overline, performance indicator, description, and title into a cohesive content area.

**Composition:**

```
Content Group
├── Overline (optional)
├── Performance Indicator (optional, Medium size)
├── Description (optional)
└── Title (Default or Large)
```

**Typography:**

| Element | Token |
|---------|-------|
| Overline | `font.label.xsmall.strong` (12px, 600, uppercase) |
| Description | `font.label.small.default` (14px, 400) |
| Title | per Title block spec |

---

### Trailing Block

The trailing action element positioned in the top-right corner of the widget.

**Options:**
- Icon Action (20px icon, 40px container)
- Badge (status indicator)
- Custom widget

**Specs:**

| Property | Value |
|----------|-------|
| Container | 40×40px |
| Icon size | 20px |
| Position | top-right of Top zone |
| Touch target | 48×48px |

---

### Linear Progress Bar – Stepped

A segmented progress bar showing discrete steps.

**Specs:**

| Property | Value |
|----------|-------|
| Height | 6px |
| Border radius | 3px |
| Track color | `#1F002F1A` |
| Active segment | `#652590` |
| Gap between segments | 2px |
| Label position | above bar, left-aligned |

---

### Linear Progress Bar – Determinate

A continuous progress bar showing percentage completion.

**Specs:**

| Property | Value |
|----------|-------|
| Height | 6px |
| Border radius | 3px |
| Track color | `#1F002F1A` |
| Fill color | `#652590` |
| Label | percentage text above bar |
| Transition | `width 300ms ease` |

---

### List Row Actionable

A tappable list row within the widget. Supports leading icon, primary/secondary labels, and trailing element.

**Anatomy:**

```
List Row Actionable
├── Leading (optional: icon, avatar, image)
├── Content
│   ├── Primary Label
│   └── Secondary Label (optional)
└── Trailing (optional: value, chevron, icon)
```

**Specs:**

| Property | Value |
|----------|-------|
| Row height | variable (min 48px) |
| Padding horizontal | 20px |
| Padding vertical | 12px |
| Primary label | `font.label.small.strong` (14px, 600) |
| Secondary label | `font.label.small.default` (14px, 400) |
| Divider between rows | 1px, `#1F002F1A` |

**Variants:**
- Read-Only (non-tappable, no trailing chevron)
- Actionable (tappable, trailing chevron or value)
- With amount (trailing formatted currency)
- Multi-line (2 rows of secondary content)

---

### List Block

Container that groups multiple List Row items with a section header.

**Specs:**

| Property | Value |
|----------|-------|
| Max visible rows | configurable |
| Overflow | scroll or "see all" link |
| Section header | `font.label.medium.strong` (16px, 600) |
| Dividers | between each row |

---

### Button Group Block

Action buttons placed at the bottom of the widget.

**Layouts:**

| Layout | When |
|--------|------|
| **Horizontal** | Default: 1–2 buttons side by side |
| **Vertical (stacked)** | When `isTextScaleFactorHigh` is true AND text overflows |

**Specs:**

| Property | Value |
|----------|-------|
| Button height | 36px (compact) |
| Button width | 319px (full width) or shared width |
| Button radius | 24px (pill) |
| Gap between buttons | 8px (vertical), 12px (horizontal) |
| Container padding | 12px horizontal |
| Primary button | `buttonV3` type=primary, compact |
| Secondary button | `buttonV3` type=secondary, compact |

**Text Scaling behavior:**

| `isTextScaleFactorHigh` | 2 actions | Text overflows | Orientation |
|------------------------|-----------|----------------|-------------|
| ❌ | ✅ | ❌ | Default Horizontal |
| ❌ | ✅ | ✅ | Default Horizontal, with truncation |
| ✅ | ✅ | ❌ | Default Horizontal |
| ✅ | ✅ | ✅ | **Stacked Vertical** |

---

### Offer Banner Block

A promotional banner placed at the bottom of the widget, below the main content and optional progress bar.

**Anatomy:**

```
Offer Banner
├── Banner Image / Content (319 × variable)
├── Separator (4px)
└── Action area (optional tap target)
```

**Specs:**

| Property | Value |
|----------|-------|
| Banner width | 319px |
| Banner height | 68–121px (variable) |
| Separator | 4px height |
| Container padding | 12px |
| Touch target | Full banner area |
| Skeleton | 343×116px placeholder |

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Custom Widget 4xN widget | `NudsWidget4xN` |
| Type string | `widget4xN` | `widget4xN` in `COMPONENT_REGISTRY` |
| Category | Cards | Cards |
| File | — | `screen-builder/src/components/preview/nuds/NudsWidget4xN.tsx` |
