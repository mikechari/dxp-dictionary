# NuDS V2 — Components & Templates

> **File**: NuDS – Components & Templates · **Figma**: [Page 1:2](https://www.figma.com/design/Rl4vGovHZFcdH0XRsqyVPs/NuDS-%E2%80%93-Components---Templates?node-id=1-2)

The complete NuDS V2 component library. This page contains **44 components** arranged horizontally in a single row (91,667px wide). Each component has its own specification frame with overview, properties, variants, and tokens.

---

## Component Index

| # | Component | Frame ID | Width | Height | x Position |
|---|-----------|----------|-------|--------|------------|
| 1 | **Artwork Card** | `84804:41409` | 1920 | 2231 | 0 |
| 2 | **Avatar** | `84805:32907` | 1920 | 4902 | 2120 |
| 3 | **Badge** | `92532:78095` | 1920 | 2141 | 4240 |
| 4 | **Bottom Bar** | `92380:87144` | 1920 | 3624 | 6360 |
| 5 | **Button** | `92348:57805` | 2128 | 5172 | 8480 |
| 6 | **Button Link** | `84805:37449` | 1920 | 2605 | 10808 |
| 7 | **Callout Box** | `92550:100978` | 1920 | 2480 | 12928 |
| 8 | **Data Select** | `92550:99028` | 2231 | 3754 | 15048 |
| 9 | **Date Picker** | `84805:41223` | 1920 | 2959 | 17479 |
| 10 | **Divider** | `84805:45631` | 1920 | 2019 | 19599 |
| 11 | **Filter Chip** | `123649:36193` | 1920 | 1261 | 21719 |
| 12 | **Filter Bar** | `123649:36348` | 1920 | 1647 | 23839 |
| 13 | **Header** | `84805:45768` | 1920 | 4480 | 25959 |
| 14 | **Highlight Card** | `98942:44752` | 3244 | 3535 | 28079 |
| 15 | **Icon Action** | `92634:78520` | 1920 | 1836 | 31523 |
| 16 | **Inline Actions** | `84818:47374` | 1920 | 3823 | 33643 |
| 17 | **Input Text** | `92629:106587` | 1920 | 4682 | 35763 |
| 18 | **Input Controls** | `84830:48270` | 1920 | 3120 | 37883 |
| 19 | **Input Dropdown** | `92629:112168` | 1920 | 3536 | 40003 |
| 20 | **Input Password** | `96843:56378` | 1920 | 4519 | 42123 |
| 21 | **Input Pin** | `84830:49446` | 1920 | 2865 | 44243 |
| 22 | **Instalment List Row** | `92550:104402` | 1920 | 3379 | 46363 |
| 23 | **List Row** | `84888:52890` | 1920 | 4397 | 48483 |
| 24 | **List Title** | `92031:54962` | 1920 | 2498 | 50603 |
| 25 | **Loading Indicator** | `106469:43720` | 1920 | 2488 | 52723 |
| 26 | **Linear Progress Bar** | `84888:62910` | 1920 | 2344 | 54843 |
| 27 | **Navigation List** | `84888:55314` | 2064 | 6910 | 56963 |
| 28 | **Page Control** | `84888:59636` | 1920 | 1980 | 59227 |
| 29 | **Pie Chart** | `122352:45598` | 1920 | 2425 | 61347 |
| 30 | **Pin Code** | `84888:59781` | 1920 | 3127 | 63467 |
| 31 | **Product Snapshot** | `84888:60504` | 1920 | 4284 | 65587 |
| 32 | **Search** | `92362:58612` | 1920 | 3092 | 67707 |
| 33 | **Search Bar** | `123649:36445` | 1920 | 2559 | 69827 |
| 34 | **Slider** | `92629:110181` | 1920 | 3089 | 71947 |
| 35 | **Tabs** | `84897:65595` | 1920 | 3079 | 74067 |
| 36 | **Tag** | `92634:42042` | 1920 | 1906 | 76187 |
| 37 | **Tile** | `111425:50983` | 1280 | 9495 | 78307 |
| 38 | **Timeline** | `84897:66672` | 1920 | 4441 | 79787 |
| 39 | **Toast** | `92550:103468` | 1920 | 2612 | 81907 |
| 40 | **Tooltip** | `92531:61530` | 1920 | 2502 | 84027 |
| 41 | **Top Bar** | `111060:59503` | 1280 | 8588 | 86147 |
| 42 | **Transaction List Row** | `84897:68354` | 1920 | 3346 | 87627 |
| 43 | **Transaction Feed** | `84897:69742` | 1920 | 5107 | 89747 |
| 44 | **(Alt row)** | `55824:35323` | — | — | — |

---

## V2-Only Components (not in V3 Handoff)

These components exist in V2 but don't have a V3 Magic handoff yet:

| Component | Description |
|-----------|-------------|
| **Artwork Card** | Decorative card with illustration |
| **Highlight Card** | Promotional/highlighted card (3244px wide — largest) |
| **Input Controls** | Toggle, checkbox, radio in V2 layout |
| **Instalment List Row** | Installment-specific list row |
| **Navigation List** | Full navigation list (6910px tall — tallest) |
| **Pie Chart** | Data visualization chart |
| **Product Snapshot** | Product summary card |
| **Search** | Full search flow (distinct from Search Bar) |
| **Transaction Feed** | Full transaction history feed |

---

## V2 → V3 Migration Status

Components with V3 (Magic) handoffs available:

| V2 Component | V3 Handoff Available | Notes |
|-------------|---------------------|-------|
| Avatar | ✅ | New sizes (XSmall, XLarge, 2XLarge) |
| Badge | ✅ | Label On/Off prop added |
| Bottom Bar | ✅ | Interaction style update |
| Button | ✅ | On Color prop, shadow, font changes |
| Button Link | ✅ | — |
| Callout Box | ✅ | — |
| Data Select | ✅ | Border size 2→1px |
| Filter Chip | ✅ | 6 token changes |
| Filter Bar | ✅ | Spacing update |
| Icon Action | ✅ | icon.size.medium token |
| Input Text | ✅ | — |
| Input Password | ✅ | — |
| Input Pin | ✅ | — |
| Linear Progress Bar | ✅ | Compact 2px, Stepped variant |
| List Row | ✅ | — |
| Loading Indicator | ✅ | — |
| Search Bar | ✅ | V2→V3 tokens |
| Slider | ✅ | — |
| Tabs | ✅ | Tab Bar in V3 |
| Tag | ✅ | — |
| Tile | ✅ | Carousel + Grid layouts |
| Timeline | ✅ | Interaction update |
| Toast | ✅ | Snackbar in V3 |
| Tooltip | ✅ | — |
| Top Bar | ✅ | 1st Level + Default variants |
| Transaction List Row | ✅ | — |

---

## How to Use

To get detailed specs for any V2 component, use the Figma MCP tools with:
- **fileKey**: `Rl4vGovHZFcdH0XRsqyVPs`
- **nodeId**: the Frame ID from the index above

Example: `get_metadata(nodeId="92348:57805", fileKey="Rl4vGovHZFcdH0XRsqyVPs")` → Button V2 specs.
