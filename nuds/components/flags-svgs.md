# Flags SVGs

> **File**: NuDS – Foundations · **Figma**: [Page 144:366](https://www.figma.com/design/p1lMAN21rmTs5PTcwSOzQo/NuDS-%E2%80%93-Foundations?node-id=144-366)

The complete flag asset library for the NuDS design system. Contains **105 country/currency flags** in two sizes.

---

## Sizes

| Size | Dimensions | Usage |
|------|-----------|-------|
| **Standard** | 64 × 64px | Default flag in Avatar Flag variant, dropdowns, selectors |
| **Large** | 150 × 150px | Detail views, profile context (subset of countries) |

Not all countries have the large (150px) variant — some only have the 64px version.

---

## Available Flags (105)

### Americas (15)
Argentina, Brazil, Canada, Chile, Colombia, Costa Rica, Dominican Republic, El Salvador, Guatemala, Honduras, Jamaica, Mexico, Nicaragua, Panama, Peru, United States, Uruguay

### Europe (38)
Andorra, Austria, Belgium, Bulgaria, Croatia, Cyprus, Czech Republic, Denmark, Estonia, Euro, Finland, France, Georgia, Germany, Greece, Guernsey, Hungary, Iceland, Ireland, Isle of Man, Italy, Jersey, Latvia, Lichtenstein, Lithuania, Luxembourg, Malta, Monaco, Netherlands, Norway, Poland, Portugal, Romania, San Marino, Slovakia, Slovenia, Spain, Sweden, Switzerland, Turkey, Ukraine, United Kingdom, Vatican

### Asia & Pacific (20)
Australia, Bahrain, Bangladesh, Brunei, China, Fiji, Hong Kong, India, Indonesia, Israel, Japan, Kuwait, Laos, Malaysia, Nepal, New Zealand, Oman, Pakistan, Philippines, Qatar, Saudi Arabia, Singapore, South Korea, Sri Lanka, Taiwan, Thailand, United Arab Emirates, Vietnam

### Africa (13)
Botswana, Egypt, Ghana, Kenya, Lesotho, Mauritius, Morocco, Mozambique, Namibia, Nigeria, South Africa, Tanzania, Uganda, Zambia

### Currencies (2)
Euro, West African CFA Franc

---

## Usage in NuDS Components

| Component | Flag Usage |
|-----------|-----------|
| **Avatar** (Flag variant) | 64×64px flag in circular mask |
| **Avatar Badge** (Flag variant) | 20×20px (scaled down from 64px source) |
| **Dropdown** | 64×64px alongside country/currency name |
| **Data Select** | Country selection context |
| **Top Bar** (Geo context) | Country indicator |

---

## Platform Mapping

| Property | Flutter | Web |
|----------|---------|-----|
| Asset type | SVG vectors | SVG or PNG |
| Standard size | 64×64px | 64×64px |
| Large size | 150×150px | 150×150px |
| Storage | `assets/` directory | Public/CDN |
