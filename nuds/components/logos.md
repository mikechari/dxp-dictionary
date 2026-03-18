# Logos

> **File**: NuDS – Foundations · **Figma**: [Page 144:367](https://www.figma.com/design/p1lMAN21rmTs5PTcwSOzQo/NuDS-%E2%80%93-Foundations?node-id=144-367)

The complete logo asset library for the NuDS design system. Contains logos for merchants, products, banks, crypto currencies, and brand signatures.

---

## Categories

| # | Category | Frame ID | Size | Count | Description |
|---|----------|----------|------|-------|-------------|
| 1 | **Signature** | `9946:94` | 6151 × 725px | — | Nubank brand signature/wordmark |
| 2 | **Products Logos** | `9710:2390` | 6151 × 725px | — | Nubank product logos (NuConta, NuInvest, etc.) |
| 3 | **Merchant Logos** | `147:22608` | 6151 × 1069px | ~30+ | Retail/service merchant logos |
| 4 | **Crypto Logo – Enabled** | `9991:2419` | 6151 × 1069px | ~30+ | Cryptocurrency logos (active state) |
| 5 | **Crypto Logo – Disabled** | `10073:3146` | 6151 × 1086px | ~30+ | Cryptocurrency logos (disabled/greyed state) |
| 6 | **Bank Logos** | `5526:28` | 6151 × 12112px | ~150+ | Bank institution logos (A–Z alphabetical) |

---

## Merchant Logos

Organized in rows of 200×117px tiles. Sample merchants include:

99, Amazon, Americanas, Assaí, and many more retail/service brands.

---

## Bank Logos

The largest collection. Organized alphabetically (A through Z) in a grid layout. Used in:
- Transfer recipient identification
- Bank selection flows
- Account display

---

## Crypto Logos

Two states available for each cryptocurrency:

| State | Background | Usage |
|-------|-----------|-------|
| **Enabled** | Dark background | Active/tradeable crypto |
| **Disabled** | Light/grey background | Inactive/unavailable crypto |

---

## Logo Dimensions

| Context | Typical Size |
|---------|-------------|
| Tile in grid | 200 × 117px |
| Avatar Logo variant | 24–64px (scaled from source) |
| List Row leading | 32–40px |

---

## Usage in NuDS Components

| Component | Logo Usage |
|-----------|-----------|
| **Avatar** (Logo variant) | Merchant/bank/crypto logo in circular mask |
| **List Row** (leading) | Small logo beside institution name |
| **Transaction Widget** | Merchant logo in transaction context |
| **Widget 2x2/4xN** | Product logos in widget headers |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Asset type | SVG / PNG | SVG / PNG |
| Storage | Rosetta keys | CDN / Rosetta |
| Resolution | @1x, @2x, @3x | Responsive |
