# Top Bar — Leading (Building Block)

> **Library**: First Level · **Status**: Ready for dev · **Namespace**: `nuds-comps` · **Figma**: [Page 1:6](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=1-6)

The Top Bar Leading building block defines the leading (left) section of the Top Bar – 1st Level. It receives either a single Avatar or an Avatar Group for multi-account scenarios.

---

## Variants

### Single Account (Avatar)

| Property | Description |
|----------|-------------|
| Component | `[Magic] Avatar` |
| Size | Medium (40×40px) |
| Touch target | 44pt |
| Usage | Standard single-account view |

### Multi-Account (Avatar Group, ≤ 2 accounts, PF selected)

| Property | Description |
|----------|-------------|
| Component | `[Magic] Avatar Group` |
| Size | 64×40px |
| Usage | Multi-account with PF (Pessoa Física) account selected |

### Multi-Account (Avatar Group, ≤ 2 accounts, PJ selected)

| Property | Description |
|----------|-------------|
| Component | `[Magic] Avatar Group` |
| Size | 64×40px |
| Usage | Multi-account with PJ (Pessoa Jurídica) account selected |

---

## Tab Variant

A separate "Tab" variant of the Leading building block shows a tab name instead of an Avatar:

| Property | Token |
|----------|-------|
| Tab name typography | font token (from design) |
| Tab name color | content token (from design) |

---

## Touch Target

| Element | Value |
|---------|-------|
| Avatar touch target | 44pt |
| Avatar Group touch target | 44pt |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Component | Part of Top Bar | Part of `NudsTopBar` / `NudsAppHeader` |
| Slot | `leading` widget | `leading` prop |
