# Handoff Process — Design to Engineering

> Source: [NuDS Magic App – Handoff (Figma)](https://www.figma.com/design/bgOjXshhmdDwyio21Pd7pa/NuDS-Magic-App-%E2%80%93-Handoff?node-id=4016-2862) — "How to Use This File" page

This document describes the official handoff process for NuDS elements (design tokens, components, and templates) from Design to Engineering.

---

## Design Handoff Steps

### 1. Specification Documentation

The designer details the element definitions — tokens, components, or templates. This includes:

- Visual specifications (colors, spacing, typography)
- Interaction behavior and states
- Accessibility requirements
- Edge cases and responsive considerations

### 2. Engineering Handoff

The designer presents the documentation to the engineers. This is a synchronous meeting where:

- The designer walks through each specification
- Engineers ask clarifying questions
- Both teams align on scope and implementation approach

### 3. Design QA

Engineers and designers review the development to ensure that specifications were followed. This includes:

- Visual comparison against Figma designs
- Interaction behavior verification
- Token usage validation
- Accessibility audit

> Additional syncs between design and engineering may be necessary to clarify questions and align the project.

---

## Page Status Indicators

Each page in the Figma handoff file has a status indicated by its marker:

| Marker | Status | Meaning |
|--------|--------|---------|
| `</>` | **Ready for dev** | Handoff is ready. Engineering can begin implementation. |
| `✓` | **Done** | Development is complete. |
| *(no marker)* | **In progress** | Handoff is still being prepared. |

---

## Section Status (within a Handoff page)

Individual sections within a handoff page can have their own status:

| Status | Description |
|--------|-------------|
| **In Progress** | Many sections are still in WIP. Engineering should wait. |
| **In Progress – Not Blocking** | The handoff is still in progress, but engineering can begin development. Sections still in WIP will be flagged. |
| **Done** | Ready for development. All specs are finalized. |

---

## Handoff Header Information

Every handoff page includes a standard header with:

| Field | Description |
|-------|-------------|
| **Component name** | Standard name adopted by both design and engineering |
| **Status** | Current handoff status (see above) |
| **Namespace** | Indicates which library the component belongs to (Core, First Level, Private Banker) |
| **PoC Designer** | The designer responsible for the handoff |

---

## Implementation Checklist

When implementing a component from a handoff:

- [ ] Read the full handoff specification before starting
- [ ] Verify the handoff status is "Ready for dev" or "In Progress – Not Blocking"
- [ ] Check the namespace to determine which library the component belongs to
- [ ] Map Figma tokens to the corresponding platform tokens (Flutter: `NuDSTokens`, Web: CSS variables)
- [ ] Implement all documented states (default, hover, pressed, disabled, loading, error)
- [ ] Follow the NuDS naming conventions for the target platform
- [ ] Register the component in the appropriate registry
- [ ] Request Design QA after implementation
- [ ] Address any feedback from Design QA

---

## Figma File Structure

The Figma handoff file is organized with pages for:

1. **How to Use This File** — Instructions and status guide (this page)
2. **Foundations (Design Tokens)** — Token definitions for colors, spacing, typography, etc.
3. **Component pages** — Individual handoff specs for each component

Each component page follows the standard handoff structure with header, specification, states, and implementation notes.
