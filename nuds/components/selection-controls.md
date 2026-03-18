# Selection Controls

> **Library**: Core (v3) · **Type strings**: `toggle`, `checkbox`, `radio` · **Files**: `NudsToggle.tsx`, `NudsCheckbox.tsx`, `NudsRadio.tsx`

## Toggle

On/off switch control with optional label.

| Property | Value |
|----------|-------|
| Track size | 48×28px |
| Track radius | 14px |
| Knob size | 24×24px |
| Knob radius | 12px |
| Active color | `#652590` |
| Inactive color | `#1F002F33` |
| Knob color | `#FFFFFF` |
| Transition | 200ms |
| Label | 16px, weight 400, `#1F002F` |

**Props**: `value` (boolean), `label` (string)

## Checkbox

Square check box with optional label.

| Property | Value |
|----------|-------|
| Box size | 24×24px |
| Border radius | 6px |
| Unchecked border | `2px solid #766380` |
| Checked background | `#652590` |
| Checkmark | SVG, 14px, `#FFFFFF`, stroke 3px |
| Label | 16px, `#1F002F` |

**Props**: `value` / `checked` (boolean), `label` (string)

## Radio

Circular radio button with optional label.

| Property | Value |
|----------|-------|
| Outer circle | 24×24px |
| Border | `2px solid #766380` (unselected) / `2px solid #652590` (selected) |
| Inner dot | 12×12px, `#652590` (when selected) |
| Label | 16px, `#1F002F` |

**Props**: `value` / `selected` (boolean), `label` (string)
