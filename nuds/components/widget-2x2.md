# Widget 2x2

> **Library**: First Level · **Status**: Ready for dev · **Type string**: `widget2x2` · **File**: `NudsWidget2x2.tsx` · **Figma**: [Variants Handoff](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=5644-7400) · [Building Blocks](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=6124-3893)

A Widget surfaces a brief amount of relevant information or functionality from the app, allowing customers to quickly view and interact with important content at a glance. Widgets are primary entry points for products, designed around JTBD and supporting both single and multi product experiences.

The Widget 2x2 is used in the home screen's 2-column grid layout. Each widget occupies one cell of the grid.

---

## Variants Overview

The Widget 2x2 has **3 handoff variants**:

| # | Variant | Frame ID | Height | Description |
|---|---------|----------|--------|-------------|
| 1 | [**Default**](#default) | `9581:67117` | 11103px | Standard widget with content and optional button |
| 2 | [**Actionable Lists**](#actionable-lists) | `5850:11456` | 10077px | Widget with tappable list rows |
| 3 | [**Read Only Lists**](#read-only-lists) | `6192:8240` | 8870px | Widget with non-interactive list rows |

---

## Specs

| Property | Value |
|----------|-------|
| Grid size | 158 × 158px (in Figma) / 165.5 × 165.5px (in code) |
| Padding | 16px (`spacing.x4`) all sides |
| Border radius | 24px (`radius.xlarge`) |
| Background | `#FFFFFF` (surface default) |
| Shadow | `0 1px 0 0 #0000000A` (elevation default) |
| Layout | vertical flex, space-between |
| Font family | Inter, -apple-system, sans-serif |

---

## Anatomy

```
Widget 2x2 (158 × 158px)
├── Top Zone (158 × 106px)
│   ├── Leading (optional: 32×32px icon/avatar, 16px from top-left)
│   └── Content (126px wide, positioned below leading or at top)
│       ├── Overline (optional)
│       └── Title
└── Bottom Zone (158 × 52px)
    └── Button (142 × 44px container, 36px button height, 8px padding)
```

---

## Default

> Frame: `9581:67117` · Height: 11103px

Standard content widget with optional leading, content area, and bottom button.

### Properties (Default)

8 property groups documented with 4 variants each, covering combinations of:
- With/without Leading (Avatar 32×32px)
- With/without Content (overline + title)
- With/without Bottom Button (142 × 44px)
- With/without Avatar Group Leading (56×32px or 104×32px)

### Behavior (Default)

**Touch targets:**

| Mode | Touch Target | Description |
|------|-------------|-------------|
| Widget only | Full 158×158px | Entire widget is tappable |
| Widget + Button | Top: 158×106px, Bottom: 158×52px | Two separate touch zones |
| Side-by-side | Per widget: 158×158px | Each widget independent |
| Side-by-side + Button | Top + Bottom per widget | Independent touch zones |

**Pressed states:**
- Widget tap: all elements change to pressed colors
- Button tap: only the button changes to pressed colors ("Só o Button muda para cores Pressed")

### Examples (Default)

9 example widgets shown in a 3×3 grid (886 × 704px), including:
- Balance widget with "Organize money" button
- Savings widget with "Save money" button
- Investments widget with "Explore" button
- Credit card widget with "Pay card" button
- Various leading configurations (Avatar, Avatar Group, no leading)

---

## Actionable Lists

> Frame: `5850:11456` · Height: 10077px

Widget variant containing tappable list rows for quick access to items.

### Anatomy (Actionable Lists)

```
Actionable List Widget (158 × 158px)
├── Top Zone
│   └── Content (title/overline)
└── List Zone
    ├── List Row 1 (tappable)
    ├── List Row 2 (tappable)
    └── ... (scrollable/limited)
```

### Properties (Actionable Lists)

Documented variants include:
- Number of visible rows (1–4)
- Leading elements per row (icon, avatar, image)
- Trailing elements per row (amount, chevron, badge)

### Behavior (Actionable Lists)

**Touch targets:**

| Element | Touch Target |
|---------|-------------|
| Widget header | Top content area |
| Each list row | Full row width × row height |
| List row actions | Per action element |

3 behavior structures documented:
1. Single widget with list rows — each row independently tappable
2. Pressed state on individual rows
3. Scrollable overflow when rows exceed widget height

### Accessibility (Actionable Lists)

Full accessibility handoff included (1745px section height):
- Screen reader focus order per list row
- Text scaling support

---

## Read Only Lists

> Frame: `6192:8240` · Height: 8870px

Widget variant containing non-interactive list items for display purposes.

### Anatomy (Read Only Lists)

```
Read Only List Widget (158 × 158px)
├── Top Zone
│   └── Content (title/overline)
└── List Zone
    ├── List Row 1 (read-only)
    ├── List Row 2 (read-only)
    └── ...
```

### Properties (Read Only Lists)

Same layout as Actionable Lists but:
- No trailing chevrons
- No tap targets on individual rows
- Used for status displays, summaries, informational content

### Behavior (Read Only Lists)

| Element | Touch Target |
|---------|-------------|
| Widget (entire) | Full 158×158px |
| Individual rows | None (read-only) |

Widget-level tap navigates to a detail screen; individual rows are not interactive.

### Accessibility (Read Only Lists)

Simplified accessibility (234px section height) — widget announced as a single grouped element.

### Examples (Read Only Lists)

Example configurations shown in the Examples section (1116px).

---

## Properties (Common)

| Prop | Type | Description |
|------|------|-------------|
| `overline` | `string` | Small label above title |
| `title` | `string` | Main heading |
| `description` | `string` | Body text at bottom |
| `icon` | `string` | Leading icon name (20px, `#652590`) |
| `backgroundColor` | `string` | Custom background (default: `#FFFFFF`) |
| `borderRadius` | `number` | Custom radius (default: 24) |

---

## Building Blocks

> **Figma**: [Page 6124:3893](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=6124-3893)

The Widget 2x2 is assembled from **13 reusable building blocks** (excluding deprecated). Each is documented as an independent handoff.

### Block Index

| # | Building Block | Frame ID | Description |
|---|---------------|----------|-------------|
| 1 | [**Leading**](#leading) | `6124:5696` | Leading icon/avatar/avatar group |
| 2 | [**Overline**](#overline) | `6125:7497` | Small label text above title |
| 3 | [**Title**](#title) | `6156:18217` | Main heading text |
| 4 | [**Description**](#description) | `6173:26024` | Body text / content area |
| 5 | [**Content Group**](#content-group) | `6182:28416` | Overline + PI + Description + Title |
| 6 | [**List Row Actionable**](#list-row-actionable) | `8083:66950` | Tappable list row |
| 7 | [**List Row Read-Only**](#list-row-read-only) | `8164:81835` | Non-tappable list row |
| 8 | [**List**](#list) | `8276:17373` | Container for list rows |
| 9 | [**Button**](#button) | `9528:9239` | Action button(s) at bottom |
| 10 | [**Button BB**](#button-bb) | `20951:66293` | Button building block (secondary) |
| 11 | [**Offer Banner**](#offer-banner) | `21768:13641` | Promotional banner section |
| 12 | [**Variants**](#variants-template) | `6719:44431` | Template visualization |
| 13 | [**Content Group** (v2)](#content-group) | `21132:69265` | Updated content group |

---

### Leading

The leading element positioned at the top-left of the widget. Shared across Default, Actionable, and Read-Only widget modes.

**Variants:**

| Variant | Component | Size |
|---------|-----------|------|
| Single Avatar | `[Magic] Avatar` | 32 × 32px |
| Avatar Group | `[Magic] Avatar Group` | 104 × 32px |
| Avatar + Badge | `[Magic] Avatar Group` + `[Magic] Badge` | 40 × 40px + Badge 90 × 20px |
| Custom Leading | `Leading` component | 32 × 32px |

---

### Overline

Small categorization label above the title. Shared across all widget modes.

**Variants:**

| Variant | Description |
|---------|-------------|
| Single line | Short overline text (16px height) |
| Two lines | Longer overline wrapping (32px height) |
| With Badge | Overline area with `[Magic] Badge` (90 × 20px) |
| Empty | No overline displayed |

**Typography:**

| Property | Token |
|----------|-------|
| Font size | 12px |
| Font weight | 600 (Semibold) |
| Color | `color.content.subtle` (`#1F002F99`) |

---

### Title

Main heading text within the widget. Shared across all widget modes.

**Variants:**

| Variant | Description | Example |
|---------|-------------|---------|
| Single line | Short title (23px height) | "Title" |
| Two lines | Longer title (34px height) | "Title wrapping two lines" |
| With long text (1 line) | Long text with ellipsis (69px height) | Lorem ipsum truncated |
| With long text (2 lines) | Long text wrapping (102px height) | Lorem ipsum wrapped |
| Amount display | Currency value | "$750.47" |
| Amount + subtitle | Amount with secondary text | "$9,999,999.99" |

**Typography tokens:**

| Element | Token |
|---------|-------|
| Title (default) | `font.label.medium.strong` (16px, 600) |
| Title (large) | `font.title.xsmall` (20px, 500) |
| Amount | `font.title.small` (24px, 500) |
| Amount subtitle | `font.label.small.default` (14px, 400) |

---

### Description

Body text content area. Positioned below the title in the widget.

**Specs:**

| Property | Value |
|----------|-------|
| Font size | 12px |
| Font weight | 400 |
| Line height | 1.3 |
| Color | `#1F002F99` (content subtle) |
| Position | auto-bottom of widget |

---

### Content Group

Groups Overline, Performance Indicator, Description, and Title into a cohesive content area.

**Composition:**

```
Content Group
├── Overline (optional) — font.label.xsmall.strong
├── Performance Indicator (optional, Medium size)
├── Description (optional) — font.label.small.default
└── Title (Default or Large size)
```

Content Group variant: "Overline + Performance Indicator (Medium) Description + Title (Default & Large)"

---

### List Row Actionable

Tappable list row within the widget. Each row supports leading, primary/secondary labels, and trailing elements.

**Specs:**

| Property | Value |
|----------|-------|
| Row height | variable (min 24px per row) |
| Primary label | `font.label.small.strong` (14px, 600) |
| Secondary label | `font.label.small.default` (14px, 400) |
| Divider | 1px between rows |

Design QA instances are provided for verification.

---

### List Row Read-Only

Non-tappable list row. Same visual specs as Actionable but without touch targets or trailing chevrons.

| Property | Value |
|----------|-------|
| Row height | 24px (single) or 16px (compact) |
| Interaction | None (read-only) |

---

### List

Container that groups multiple List Row items.

**Specs:**

| Property | Value |
|----------|-------|
| Max rows | configurable |
| Row dividers | between each row |
| Overflow | scroll or truncated |

Notes: "Widgets are larger for easier visualization" and "Lists are larger for easier visualization" — sizes in Figma may be scaled up for readability.

---

### Button

Action button(s) at the bottom of the widget. Used in both 2x2 and 4xN widgets.

**Specs:**

| Property | Value |
|----------|-------|
| Button style | `buttonV3` compact (36px height) |
| Button radius | 24px (pill) |
| Width | fills available widget width |
| Primary | `type=primary` |
| Secondary | `type=secondary` |

**Layouts:**
- Single button: full width
- Two buttons: stacked vertically with 8px gap

---

### Button BB

Secondary button building block with `invertHierarchy` toggle:

| Property | Description |
|----------|-------------|
| `invertHierarchy: false` | Primary button on top, secondary below |
| `invertHierarchy: true` | Secondary button on top, primary below |

---

### Offer Banner

Promotional banner section at the bottom of the widget.

**Specs:**

| Property | Value |
|----------|-------|
| Banner content | Cross-sell message with button |
| Text scaling | Max 130% |
| Screen reader | Includes "Toque duas vezes para alternar" hint |

**Accessibility:**
- Screen reader documentation included
- Text scaling limit: 130% max
- Touch target covers full banner area

---

### Variants Template

A visualization template showing all widget configurations for design QA and reference.

---

## Accessibility

- Widget is announced as a grouped element
- Leading (avatar) may be excluded from screen reader focus (decorative)
- Text scaling supported up to platform limit
- Component height should not change with text scaling
- Offer Banner text scaling: max 130%

---

## Platform Mapping

| Property | Flutter | Web (screen-builder) |
|----------|---------|---------------------|
| Component | Custom Widget 2x2 | `NudsWidget2x2` |
| Type string | `widget2x2` | `widget2x2` in `COMPONENT_REGISTRY` |
| Category | Cards | Cards |
| Grid size | `NuDSTokens.widget2x2Width` (165.5px) | 165.5 × 165.5px |
| File | — | `screen-builder/src/components/preview/nuds/NudsWidget2x2.tsx` |
