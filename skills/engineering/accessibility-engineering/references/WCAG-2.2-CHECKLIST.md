# WCAG 2.2 AA Audit Checklist

Quick-reference criteria for [`accessibility-engineering`](../SKILL.md). Map confirmed failures to a specific Success Criterion (SC); label non-SC usability improvements as **Recommendations**.

## WCAG 2.2 additions (frequently missed in 2.1 checklists)

| SC | Level | Requirement |
| --- | --- | --- |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Focused item is not entirely hidden by sticky headers, footers, banners, or cookie dialogs. |
| 2.5.7 Dragging Movements | AA | Any drag-and-drop or slider-drag action has a single-pointer alternative (buttons, click-to-move, numeric input). |
| 2.5.8 Target Size (Minimum) | AA | Interactive targets are at least `24×24 CSS px` (or have adequate 24 px spacing / inline-text / user-agent exceptions). Note: `44×44 CSS px` is **AAA** (SC 2.5.5), not an AA violation. |
| 3.2.6 Consistent Help | A | Repeated help mechanisms (contact, chat, FAQ link) appear in the same relative order across pages. |
| 3.3.7 Redundant Entry | A | Information already entered in the same multi-step process is auto-populated or selectable, not re-asked (unless security/validity requires it). |
| 3.3.8 Accessible Authentication (Minimum) | AA | Login/auth does not require a cognitive function test (memorized password without paste/password-manager support, puzzle CAPTCHA) without an accessible alternative. |

## Core WCAG 2.1 / 2.2 AA checks

- **Perceivable:**
  - `1.1.1 Non-text Content (A)`: informative images have concise `alt`; decorative icons/images use `alt=""` or `aria-hidden="true"`.
  - `1.3.1 Info and Relationships (A)`: semantic landmarks (`header`, `nav`, `main`, `footer`), logical heading hierarchy (no skipped levels for visual sizing), real `<table>` headers (`<th scope>`), real `<fieldset>`/`<legend>` for grouped radio/checkboxes.
  - `1.4.3 Contrast (Minimum) (AA)`: `>= 4.5:1` for normal text, `>= 3:1` for large text (`>= 18pt` / `24px` or `>= 14pt` / `18.67px` bold).
  - `1.4.4 Resize Text` & `1.4.10 Reflow (AA)`: usable at 200% zoom and 320 CSS px viewport width without losing content or requiring two-dimensional scrolling.
  - `1.4.11 Non-text Contrast (AA)`: `>= 3:1` for interactive control borders, icons conveying meaning, and focus indicators against adjacent colors.
  - `1.4.13 Content on Hover or Focus (AA)`: tooltips/popovers triggered by hover/focus are dismissible (`Escape`), hoverable, and persistent until dismissed.
- **Operable:**
  - `2.1.1 Keyboard` & `2.1.2 No Keyboard Trap (A)`: every interactive control works via keyboard alone; focus can always leave non-modal regions.
  - `2.4.3 Focus Order (A)` & `2.4.7 Focus Visible (AA)`: DOM order matches visual order; never strip `outline` without an equally visible `:focus-visible` replacement.
  - `2.3.3 Animation from Interactions (AAA, strong recommendation)` & `2.2.2 Pause, Stop, Hide (A)`: respect `prefers-reduced-motion: reduce`; provide pause/stop for auto-updating or moving content lasting >5 s.
- **Understandable:**
  - `3.1.1 Language of Page (A)`: `<html lang="...">` set accurately.
  - `3.3.1 Error Identification (A)` & `3.3.2 Labels or Instructions (A)`: programmatic `<label for>`, descriptive error text tied via `aria-describedby`, `aria-invalid="true"` on invalid controls.
- **Robust:**
  - `4.1.2 Name, Role, Value (A)`: every custom widget exposes accurate accessible name, role, state (`aria-expanded`, `aria-selected`, `aria-checked`), and keyboard bindings matching WAI-ARIA APG.
  - `4.1.3 Status Messages (AA)`: toasts, async validation, and loading status use `role="status"` / `aria-live="polite"` (or `role="alert"` for urgent errors) without stealing focus.

## Widgets, live regions, and structure

Check these against the matching WAI-ARIA APG pattern. Prefer a native element where one exists.

- **Current item:** the active nav link, breadcrumb, or step carries `aria-current`, not styling alone (`1.3.1`).
- **Popup triggers:** a menu button exposes `aria-expanded` and an `aria-haspopup` value that matches what opens (`4.1.2`). A plain button that opens a dialog is valid without either; do not report it as a violation. A link that only navigates must not carry `aria-expanded`.
- **Dialogs:** `role="dialog"` or `<dialog>` has an accessible name (`4.1.2`).
- **Tabs:** each tab and panel reference each other, the tablist is one Tab stop with roving `tabindex`, arrow keys move between tabs, and Tab leaves the tablist (`4.1.2`, `2.4.3`).
- **Combobox with a listbox popup:** the input has `role="combobox"`, `aria-expanded`, and `aria-controls`; the list is a named `listbox` of `option`s; arrow keys update `aria-activedescendant` while focus stays in the input (`4.1.2`).
- **Live regions:** the empty `role="status"` element exists in the DOM before its text changes; a region inserted together with its message is often not announced (`4.1.3`).
- **Hidden content:** `aria-hidden="true"` does not remove focus. Use `inert`, `hidden`, or unmounting for off-screen menus and closed panels.
- **Clipped focus:** `overflow: hidden` on an ancestor can cut off a focus ring that exists in the CSS; look at it rendered (`2.4.7`).
- **Repeated controls:** "Edit" or "Remove" repeated per row names its row, for example through `aria-labelledby` (**Recommendation** when the surrounding row already gives the context, `2.4.4` / `2.4.6`).

## Common AI-generated UI anti-patterns to hunt

- `<div onClick={...}>` or `<span onClick={...}>` used as buttons/links without keyboard activation (`Enter`/`Space`), focusability (`tabIndex`), or semantic role.
- `outline-none` / `focus:outline-none` without a high-contrast `focus-visible:ring-*` replacement.
- Icon-only buttons (`<button><TrashIcon /></button>`) missing `aria-label` or visually hidden text.
- Placeholder-only inputs with no `<label>` (disappears on input and breaks accessible naming).
- Custom dropdowns, tabs, or modals missing `Escape` close, focus trap, or focus restoration on close.
- Color-only status indicators (red/green dots or borders) with no text or icon distinction.
- `aria-label` overriding visible text in a way that breaks speech-input Label in Name (`2.5.3`).
- `aria-hidden="true"` placed on a container that still holds focusable children.
