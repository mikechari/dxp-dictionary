# Offer Banner (Building Block) & Offers Section

> **Library**: First Level · **Status**: Ready for dev · **Figma**: [Page 17118:3310](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=17118-3310)

This page contains two sub-components: the **Offer Banner** building block and the **Offers Section** component.

---

## Sub-components

| # | Frame | Position | Description |
|---|-------|----------|-------------|
| 1 | Offer Banner (BB) | x=0 | Building block — individual offer card |
| 2 | Offers Section | x=right | Full section container with multiple banners |

---

## Offer Banner (Building Block)

### Overview

A promotional card used within Widget 4xN and Offers Sections. Contains a cross-sell message with optional action.

### Anatomy

Sections documented: Anatomy, Properties, Structure/Tokens, Accessibility.

### Properties

Multiple property variants documented including:
- Title configuration
- Image/illustration
- Action button
- Badge
- Skeleton state

### Structure / Tokens

Complete token specs including:
- Dimensions per variant
- Spacing (inner padding, gaps)
- Border codes
- Colors
- Dark mode tokens
- Minimum/maximum widths

### Accessibility

Screen reader specs with focus grouping documented.

---

## Offers Section

### Overview

A full-width section containing multiple Offer Banners in a horizontal scrollable layout.

### Anatomy

Container with horizontal scroll, containing Offer Banner items.

### Properties

- Section title
- Banner items (configurable count)
- Scroll behavior

### Structure / Tokens

- Full width container
- Spacing between banners
- Padding

### Accessibility

Full accessibility handoff with screen readers and text scaling specs.

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Offers Section / Offer Banner | — |
| Category | Cards / First Level | Cards |
