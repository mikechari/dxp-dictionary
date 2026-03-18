# Top Bar — Content (Building Block)

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

The Top Bar Content building block defines the center content area of the Top Bar – 1st Level. It contains the user greeting and optional tier/upsell information.

---

## Structure

The Content building block contains:

```
Content Area
├── Title (User name / Greeting)
└── Subtitle (Tier / Upsell action)
```

---

## Variants

### Title Only

| Property | Token |
|----------|-------|
| Typography | font token from design |
| Color | content token from design |
| Max lines | 1 |

### Title + Subtitle

| Property | Token |
|----------|-------|
| Title typography | font token (label.medium) |
| Title color | `color.content.on.color` |
| Subtitle typography | font token (label.small) |
| Subtitle color | `color.content.on.color` |

### Title + Upsell Button

The subtitle slot can also contain a Button component for upsell scenarios:

| Property | Description |
|----------|-------------|
| Button component | `[Magic] Button` (81×40px) |
| Usage | Upsell to higher tier (e.g., Ultravioleta, Nubank+) |
| Touch target | 44pt |

---

## Text Constraints

- Title: max **1 line**, truncated if exceeds limit
- Subtitle: max **1 line**, truncated if exceeds limit

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Part of Top Bar | Part of `NudsTopBar` / `NudsAppHeader` |
| Slot | `content` widget | `content` prop |
