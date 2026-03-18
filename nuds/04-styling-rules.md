# Styling Rules — Platform-Specific Conventions

> Source: Codebase analysis of `screen-builder/`, `screen-dictionary/`, and `nu-app/`

This document defines the styling rules and conventions that must be followed when implementing NuDS components across each platform in the DXP ecosystem.

---

## General Rules (All Platforms)

1. **IMPORTANT: Never hardcode color values** — always reference design tokens from the appropriate source
2. **IMPORTANT: Use the spacing scale** — all padding, margin, and gap values must use NuDS spacing tokens (4px base)
3. **IMPORTANT: Follow the type scale** — text must use NuDS typography tokens, not arbitrary font sizes
4. **Use semantic token names** — reference tokens by purpose (e.g., `contentDefault`) not by value (e.g., "dark purple")
5. **Respect component boundaries** — styling should be self-contained within each component

---

## screen-builder (Next.js + React + Tailwind)

### Architecture

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS 3.4 + inline styles
- **State**: Zustand stores
- **DnD**: @dnd-kit

### Two Styling Contexts

The screen-builder has two distinct styling zones:

#### 1. Editor Chrome (Tailwind CSS)

The editor panels, toolbars, and layout use Tailwind utility classes with the `editor-*` color palette:

```css
/* Use these Tailwind classes for editor UI */
bg-editor-bg         /* #0D0D0D */
bg-editor-surface    /* #1A1A1A */
text-editor-text     /* #E5E5E5 */
text-editor-textMuted /* #888888 */
border-editor-border /* #2A2A2A */
```

#### 2. NuDS Preview Components (Inline Styles)

NuDS components inside the phone preview must use **inline styles** to match Flutter rendering fidelity:

```tsx
// CORRECT — inline styles for NuDS components
<button style={{
  height: '48px',
  borderRadius: '24px',
  backgroundColor: '#820AD1',
  color: '#FFFFFF',
  fontSize: '14px',
  fontWeight: 600,
}}>
  Button
</button>

// WRONG — do NOT use Tailwind for NuDS preview components
<button className="h-12 rounded-3xl bg-purple-600 text-white text-sm font-semibold">
  Button
</button>
```

### Rules

- IMPORTANT: NuDS preview components must use **inline styles**, not Tailwind utilities
- Tailwind is exclusively for the editor chrome (panels, headers, toolbars)
- NuDS preview scopes under the `.nuds-preview` CSS class
- Use `className` for layout utilities (`flex`, `items-center`, `gap-2`) alongside `style` for visual properties
- Path aliases: use `@/` prefix (e.g., `import { NudsButton } from '@/components/preview/nuds/NudsButton'`)

### Font Stack

```css
/* NuDS preview font */
font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Editor chrome font */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

---

## screen-dictionary (Vite + React + Tailwind)

### Architecture

- **Framework**: Vite + React
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Structure**: Monorepo with `server/` and `web/` workspaces

### Color Palette

```javascript
// tailwind.config.js
colors: {
  nu: {
    purple: '#820AD1',
    'purple-dark': '#6B08AD',
    'purple-light': '#F3E5F5',
  }
}
```

### Rules

- Use Tailwind utility classes with the `nu-*` color palette
- Standard Tailwind conventions apply (responsive prefixes, state variants)
- Components are in `web/src/components/`
- API client is in `web/src/api/client.ts`
- Type definitions are centralized in `web/src/types/index.ts`

---

## nu-app (Flutter + Dart)

### Architecture

- **Framework**: Flutter 3.7+ with Dart
- **SDUI**: Stac library for server-driven UI
- **Design tokens**: `NuDSTokens` class in `lib/tokens/nuds_tokens.dart`

### Using Tokens

```dart
import 'package:nu_app/tokens/nuds_tokens.dart';

// Colors
Container(
  color: NuDSTokens.surfaceDefault,
  child: Text(
    'Hello',
    style: NuDSTokens.paragraphMediumDefault,
  ),
);

// Spacing
Padding(
  padding: EdgeInsets.all(NuDSTokens.spacingX4), // 16px
  child: ...,
);

// Border Radius
ClipRRect(
  borderRadius: BorderRadius.circular(NuDSTokens.radiusXLarge), // 24px
  child: ...,
);

// Theme
MaterialApp(
  theme: NuDSTokens.lightTheme(),
  darkTheme: NuDSTokens.darkTheme(),
);
```

### Rules

- IMPORTANT: Always import and use `NuDSTokens.*` constants — never hardcode values
- Apply `NuDSTokens.lightTheme()` at the app level via `MaterialApp`
- Use Material Design 3 (`useMaterial3: true`) configured through the NuDS theme
- Custom widget parsers go in `lib/parsers/`
- Widgetbook component catalog entries go in `lib/widgetbook/components/`
- Static screen assets go in `assets/screens/`

### Stac Integration

- All widget definitions follow the Stac JSON schema
- Custom parsers extend Stac's parser system
- Widget types use camelCase strings matching the BDUI type registry

---

## Cross-Platform Consistency

### Token Mapping

When implementing the same component across platforms, ensure token values match:

| Design Token | Flutter | Web CSS | Web Tailwind |
|-------------|---------|---------|-------------|
| Primary accent | `NuDSTokens.accentPrimary` | `var(--nuds-surface-accent-primary)` | `nu-purple` |
| Default text | `NuDSTokens.contentDefault` | `var(--nuds-content-default)` | — |
| 16px spacing | `NuDSTokens.spacingX4` | `16px` | `p-4` |
| XL radius | `NuDSTokens.radiusXLarge` | `24px` | `rounded-3xl` |

### Naming Conventions

| Context | Convention | Example |
|---------|-----------|---------|
| Component files (React) | PascalCase with `Nuds` prefix | `NudsButton.tsx` |
| Component type strings | camelCase | `buttonV3` |
| Flutter parsers | snake_case with `_parser` suffix | `widget2x2_parser.dart` |
| CSS variables | kebab-case with `--nuds-` prefix | `--nuds-content-default` |
| Tailwind colors | kebab-case with `nu-` prefix | `nu-purple` |

---

## Accessibility Rules

- All interactive elements must have `aria-label` (web) or `semanticsLabel` (Flutter)
- Buttons must support `aria-disabled` and `aria-busy` states
- Color contrast must meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- Focus states must be visible and use the accent color
- Loading states must be announced to screen readers

---

## What NOT to Do

- Do NOT install additional CSS frameworks (Bootstrap, Material UI, etc.)
- Do NOT install additional icon libraries without explicit approval
- Do NOT use arbitrary color values — always reference tokens
- Do NOT use Tailwind classes inside NuDS preview components
- Do NOT modify `NuDSTokens` without updating the Figma source first
- Do NOT add custom shadows — use the `elevationDefault` token
- Do NOT skip the Design QA step after implementation
