# List Section

> **Library**: Core (v3) · **Status**: Ready for dev · **Type string**: `listSection` · **Figma**: [Page 6841:5179](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=6841-5179)

A container grouping multiple List Row items under a section header, with card-style background and border radius.

---

## Anatomy

| Element | Description |
|---------|-------------|
| Container | Card with rounded corners, groups all rows |
| Section Title | Optional header (`[Magic] Section Title`, 375×48px) |
| List group | Wrapper for list rows |
| List Row items | Individual rows with leading, content, secondary, divider |

---

## Properties

### Section Title

The header of the list section with configurable title text.

### Children

Supports multiple List Row types:
- Actionable (tappable with chevron)
- Read-only (display only)
- With leading icon/avatar
- With secondary trailing content

### Dividers

Configurable per item: top divider, bottom divider.
Touch target per row: 48px min height.

---

## Structure / Tokens

### Dimensions

| Property | Value |
|----------|-------|
| Width | full width (375px in design) |
| Section Title | 375×48px |
| Container height | variable (sum of rows) |
| Border radius | `radius.xlarge` (24px) |

### Spacing

| Property | Token |
|----------|-------|
| Side padding | `spacing.x4` (16px) |
| Top padding | `spacing.x3` (12px) |
| Bottom padding | `spacing.x5` (20px) |
| Row divider | 1px |

### Colors

Semantic token-based. Theming supported.

---

## Accessibility

### Screen Readers

Container grouping with focusable children. Each List Row receives individual focus.

### Text Scaling

Rows adapt to text scaling. Component shown at 2 scale levels with expanded row heights.

---

## Examples

Design QA examples with:
- 3-row section with leading icons
- Single-row section (compact)
- Multi-row section with mixed content types

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | List Section widget | `NudsListSection` |
| Type string | `listSection` | `listSection` in `COMPONENT_REGISTRY` |
