# Components — NuDS Component Catalog

> Source: `screen-builder/src/components/preview/nuds/index.ts` + `screen-builder/src/lib/constants.ts`

This document catalogs all NuDS components available in the design system, organized by category. Each component maps from a **camelCase type string** (used in BDUI JSON) to a React preview implementation and a Flutter widget.

---

## Component Interface

Every NuDS preview component implements the `NudsComponentProps` interface:

```typescript
interface NudsComponentProps {
  node: BduiNode
  resolvedProps: Record<string, unknown>
  renderChildren: () => React.ReactNode
  tokens: NudsTokens
  viewModelData: Record<string, unknown>
  onSelect?: (editorId: string) => void
  onHover?: (editorId: string | null) => void
  isSelected?: boolean
  isHovered?: boolean
}
```

---

## Layout Components

Components that define structure and spatial organization.

| Type | Component | Description |
|------|-----------|-------------|
| `scaffold` | `NudsScaffold` | Top-level page scaffold (analogous to Flutter's `Scaffold`) |
| `column` | `NudsColumn` | Vertical flex layout |
| `row` | `NudsRow` | Horizontal flex layout |
| `container` | `NudsContainer` | Generic container with padding/margin |
| `padding` | `NudsPadding` | Adds padding around children |
| `sizedBox` | `NudsSizedBox` | Fixed-size box (width/height constraints) |
| `center` | `NudsCenter` | Centers child within available space |
| `stack` | `NudsStack` | Overlapping children (position: relative) |
| `gridLayout` | `NudsGridLayout` | CSS grid-based layout |
| `scrollable` | `NudsScrollable` | Scrollable container |
| `wrap` | `NudsWrap` | Flow layout that wraps to next line |
| `spacer` | `NudsSpacer` | Flexible space between elements |

### Rules
- `scaffold` should only be used as the root component of a screen
- `column` and `row` are the primary layout primitives — prefer these over custom flex containers
- `sizedBox` is used for explicit sizing; prefer spacing tokens for padding/margin

---

## Text Components

Components for rendering text content with NuDS typography.

| Type | Component | Description |
|------|-----------|-------------|
| `text` | `NudsText` | General text with NuDS type scale |
| `sectionTitle` | `NudsSectionTitle` | Section heading with optional action |
| `labelDescription` | `NudsLabelDescription` | Label + description pair |
| `textLink` | `NudsTextLink` | Tappable inline text link |

### Rules
- Text components reference the NuDS type scale (e.g., `titleSmall`, `labelSmallStrong`)
- Never use raw `<p>` or `<span>` in NuDS preview — always use the `text` component type

---

## Button Components

Interactive action components.

| Type | Component | Variant | Description |
|------|-----------|---------|-------------|
| `elevatedButton` | `NudsButton` | `primary` | Primary filled button (legacy V2 name) |
| `outlinedButton` | `NudsButton` | `secondary` | Outlined/secondary button (legacy V2 name) |
| `ghostButton` | `NudsButton` | `ghost` | Transparent ghost button |
| `destructiveButton` | `NudsButton` | `destructive` | Red destructive action button |
| `buttonV3` | `NudsButton` | via `type` prop | V3 unified button (uses `type` prop for variant) |
| `buttonIconV3` | `NudsButtonIconV3` | Icon-only | V3 icon-only circular button |
| `iconButton` | `NudsIconButton` | — | Icon button |
| `buttonLink` | `NudsButtonLink` | — | Text-style link button |
| `iconAction` | `NudsIconAction` | — | Icon with action (typically in headers) |
| `actionRow` | `NudsActionRow` | — | Row of action buttons |

### Button Style Map

| Variant | Background | Text Color | Border |
|---------|------------|------------|--------|
| `primary` | `#820AD1` | `#FFFFFF` | none |
| `secondary` | `#F0ECF5` | `#1F002F` | `1px solid #1F002F1A` |
| `ghost` | `transparent` | `#820AD1` | none |
| `destructive` | `#D01D1C` | `#FFFFFF` | none |

### Button Specs

- Height: 48px (standard), 36px (compact)
- Border radius: 24px (pill shape)
- Typography: `labelSmallStrong` (14px, weight 600)
- Horizontal padding: 24px
- Disabled state: bg `#E8E5EA`, color `#1F002F4D`, opacity 0.5

### Rules
- Prefer `buttonV3` with the `type` prop over legacy V2 button types for new components
- The `expand` prop makes buttons full-width
- Loading state shows a spinner, hiding the label
- Always provide `semanticsLabel` for accessibility

---

## List Components

Components for rendering list items and sections.

| Type | Component | Description |
|------|-----------|-------------|
| `listRow` | `NudsListRow` | Single list item row |
| `listSection` | `NudsListSection` | Grouped list section with header |

### Rules
- `listSection` groups multiple `listRow` items under a shared header
- List rows support leading icon, trailing chevron, and subtitle

---

## Card Components

Container components with visual hierarchy and elevation.

| Type | Component | Description |
|------|-----------|-------------|
| `card` | `NudsCard` | Standard card container |
| `contentCard` | `NudsContentCard` | Content-focused card |
| `infoCard` | `NudsInfoCard` | Informational card with icon |
| `expandableCard` | `NudsExpandableCard` | Card that expands/collapses |
| `calloutBox` | `NudsCalloutBox` | Callout/highlight box |
| `nudge` | `NudsNudge` | Promotional nudge card |
| `widget2x2` | `NudsWidget2x2` | 2x2 grid widget (165.5 × 165.5px) |
| `widget4xN` | `NudsWidget4xN` | 4-column variable height widget |

### Rules
- Cards use `radiusLarge` (16px) or `radiusXLarge` (24px) border radius
- Cards apply `elevationDefault` for subtle depth
- `widget2x2` has fixed dimensions: 165.5 × 165.5px

---

## Media & Visual Components

Components for images, icons, badges, and visual indicators.

| Type | Component | Description |
|------|-----------|-------------|
| `image` | `NudsImage` | Image display |
| `icon` | `NudsIconWrapper` | Icon from icon system |
| `illustration` | `NudsIllustration` | Larger decorative illustrations |
| `avatar` | `NudsAvatar` | User avatar (circular) |
| `avatarGroup` | `NudsAvatarGroup` | Overlapping avatar stack |
| `divider` | `NudsDivider` | Horizontal separator line |
| `tag` | `NudsTag` | Small label tag |
| `tagGroup` | `NudsTagGroup` | Group of tags |
| `badge` | `NudsBadge` | Notification badge |
| `linearProgressBar` | `NudsLinearProgressBar` | Horizontal progress bar |
| `circularProgressBar` | `NudsCircularProgressBar` | Circular progress indicator |
| `loadingIndicator` | `NudsLoadingIndicator` | Loading spinner |
| `skeletonLoader` | `NudsSkeletonLoader` | Placeholder skeleton animation |

### Rules
- `icon` renders NuDS icon names as references (matching BDUI JSON icon strings)
- `avatar` uses `radiusJumbo` (fully circular)
- `divider` maps to the NuDS border colors
- `skeletonLoader` should match the dimensions of the content it replaces

---

## Input Components

Form and user input components.

| Type | Component | Description |
|------|-----------|-------------|
| `inputText` | `NudsInputText` | Standard text input |
| `inputPassword` | `NudsInputPassword` | Password input with toggle |
| `inputPin` | `NudsInputPin` | PIN entry (multiple boxes) |
| `inputCurrency` | `NudsInputCurrency` | Currency-formatted input |
| `inputPhone` | `NudsInputPhone` | Phone number input |
| `textArea` | `NudsTextArea` | Multi-line text input |
| `searchBar` | `NudsSearchBar` | Search field with icon |
| `textField` | `NudsTextField` | Generic text field |
| `toggle` | `NudsToggle` | On/off toggle switch |
| `checkbox` | `NudsCheckbox` | Checkbox input |
| `radio` | `NudsRadio` | Radio button |
| `slider` | `NudsSlider` | Range slider |
| `segmentedControl` | `NudsSegmentedControl` | Segmented tab-like control |
| `selectorList` | `NudsSelectorList` | Selectable list |
| `datePicker` | `NudsDatePicker` | Date selection |

### Rules
- Input fields use `radiusMedium` (8px) border radius
- Active state highlights with `accentPrimary` (#820AD1)
- Error state uses `feedbackCritical` (#D01D1C)
- Disabled inputs use `surfaceDisabled` (#F0EEF1) background

---

## Feedback Components

Components for communicating status, alerts, and confirmations.

| Type | Component | Description |
|------|-----------|-------------|
| `notification` | `NudsNotification` | In-app notification banner |
| `bottomSheet` | `NudsBottomSheet` | Modal bottom sheet |
| `dialog` | `NudsDialog` | Modal dialog/alert |
| `snackbar` | `NudsSnackbar` | Transient snackbar message |

### Rules
- `bottomSheet` uses `radiusXLarge` (24px) on top corners only
- `dialog` is centered with a scrim overlay
- `snackbar` auto-dismisses after a timeout

---

## Navigation Components

Components for app-level navigation and flow control.

| Type | Component | Description |
|------|-----------|-------------|
| `appHeader` | `NudsAppHeader` | Full app header with title and actions |
| `topBar` | `NudsTopBar` | Compact top navigation bar |
| `tabBar` | `NudsTabBar` | Tab-based navigation |
| `bottomBar` | `NudsBottomBar` | Bottom navigation bar |
| `checkoutBottomBar` | `NudsBottomBar` | Checkout-specific bottom bar (alias) |
| `stepper` | `NudsStepper` | Step indicator |
| `carousel` | `NudsCarousel` | Horizontal page carousel |

### Rules
- `appHeader` sits within the 44px safe area top zone
- `bottomBar` respects the 34px safe area bottom
- `tabBar` uses `accentPrimary` for the active tab indicator

---

## Phase 3 Components

Recently added components (latest additions to the design system).

| Type | Component | Description |
|------|-----------|-------------|
| `videoPlayer` | `NudsVideoPlayer` | Video playback component |
| `separator` | `NudsSeparator` | Visual separator (alternative to divider) |
| `tooltip` | `NudsTooltip` | Contextual tooltip popup |
| `accordion` | `NudsAccordion` | Expandable/collapsible section |
| `progressSteps` | `NudsProgressSteps` | Multi-step progress indicator |
| `chip` | `NudsChip` | Interactive chip/pill |
| `banner` | `NudsBanner` | Full-width informational banner |
| `breadcrumb` | `NudsBreadcrumb` | Navigation breadcrumb trail |

---

## Component Registration

When adding a new NuDS component:

1. Create `NudsComponentName.tsx` in `screen-builder/src/components/preview/nuds/`
2. Implement the `NudsComponentProps` interface
3. Import and add to `COMPONENT_REGISTRY` in `screen-builder/src/components/preview/nuds/index.ts`
4. Add the type string to the appropriate category in `COMPONENT_CATEGORIES` in `screen-builder/src/lib/constants.ts`
5. For Flutter, create a corresponding parser in `nu-app/lib/parsers/`

### Naming Convention

- File name: `NudsComponentName.tsx` (PascalCase with `Nuds` prefix)
- Type string: `componentName` (camelCase, matching Flutter/Stac widget name)
- Export function: `NudsComponentName`
