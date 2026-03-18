# Search Bar

> **Library**: Core (v3) · **Status**: Ready for dev · **Figma**: [Page 20913:5316](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=20913-5316)

Search input with results summary. Supports interaction style updates from v2 to v3.

---

## Overview

Interaction style update affecting the **Results Summary** inside the Search Bar. Vertical padding changes from v2 to v3. The update aligns with the new visual standard for actionable and selectable elements.

---

## Specs

| Property | Value |
|----------|-------|
| Component size | 375×168px |
| Affected area | Results Summary (inside Search Bar) |

---

## V2 → V3 Token Changes

| # | Property | V2 (Before) | V3 (After) |
|---|----------|-------------|------------|
| 1 | **Vertical padding** | `spacing.x6` | `spacing.x4` |

> **Note for Engineering**: Apply the new padding token to the Results Summary container only. The search input area remains unchanged.

---

## Tokens

| Element | Token |
|---------|-------|
| Results Summary vertical padding | `spacing.x4` (16px) |

---

## Accessibility

- V2 specs already work fine; keep as is.
- Text scaling shown at 4 levels (100%, 130%, 150%, 200%).
- No changes to focus order or screen reader announcements.
