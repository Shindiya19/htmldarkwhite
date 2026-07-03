---
name: frontend-page-builder
description: Use this skill when building or scaffolding a new frontend page or component for this project. Triggers on requests like "build a page", "create a new screen", "add a settings page", "scaffold a component". Enforces our team's structure, styling approach, and accessibility baseline.
---

# Frontend Page Builder

## Folder structure
Every new page goes in `pages/<page-name>/` with exactly these files:
- `index.html` — the page markup, semantic HTML5 elements only
- `<page-name>.css` — all styling for this page, no inline `style=""` attributes
- `<page-name>.js` — page behavior, loaded with `<script defer src="...">`

## Styling rules
- Use plain CSS only. No CSS-in-JS, no inline styles, no `<style>` blocks inside HTML.
- Use the existing design tokens from `styles/tokens.css` (CSS custom properties
  like `var(--color-primary)`, `var(--spacing-md)`) — never hardcode hex values
  or pixel values directly in a page's CSS file.
- Class names follow BEM convention: `.block__element--modifier`.

## Accessibility baseline (non-negotiable)
- Every interactive element needs a visible focus state and an `aria-label`
  if it has no visible text label.
- Toggle/switch controls must be built from a real `<button>` or `<input type="checkbox">`
  (never a styled `<div>`), must be operable via keyboard (Tab/Space/Enter), and
  must expose state via `aria-checked` or `aria-pressed`.
- Color contrast must meet WCAG AA — don't rely on color alone to indicate state.

## JavaScript pattern
- Plain vanilla JavaScript (ES modules). No frameworks, no virtual DOM.
- Attach behavior via `addEventListener` in the page's `.js` file — never inline
  `onclick=""` attributes in HTML.
- Local UI state lives in plain JS variables/objects scoped to the page module;
  anything touching more than one page goes through our shared `app-store.js`
  pub/sub module — do not introduce a new global state pattern.

## Save/submit actions
- Any "Save" action must disable the button and show a loading state while the
  request is in flight, then show a toast notification on success or failure
  (use the existing `showToast()` helper from `utils/toast.js`).