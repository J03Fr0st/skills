# Accessibility Engineering

`accessibility-engineering` audits and remediates user interfaces for **WCAG 2.2 Level AA** conformance across semantic HTML, keyboard navigation, focus management, ARIA, color contrast, touch targets, motion preferences, and assistive-technology usability.

- **Invocation:** model-invoked for WCAG/a11y audits, keyboard/focus/contrast/ARIA checks, and accessibility remediation on existing UIs.
- **Default:** read-only audit when asked to audit; scoped root-component remediation plus re-verification when fixes are authorized.
- **Output:** severity-triaged findings mapped to exact WCAG 2.2 Success Criteria (separating violations from recommendations), automated check results, and an explicit list of `manual-required` assistive-technology checks.

## Key rules

- **Automated tools are partial coverage:** automated scanners catch roughly 30–40% of real barriers and never prove conformance alone.
- **Tool failure is not a clean pass:** distinguish documented violation exit codes (e.g., `pa11y` exit `2`) from execution crashes or timeouts; never report a failed run as zero violations.
- **WCAG 2.2 AA accuracy:** covers 2.2 additions (`2.4.11` Focus Not Obscured, `2.5.7` Dragging Movements, `2.5.8` Target Size `24×24 CSS px` AA vs `44×44 CSS px` AAA `2.5.5`, `3.3.7` Redundant Entry, `3.3.8` Accessible Authentication) and separates SC violations from non-SC recommendations.
- **Honest assistive-technology reporting:** never claim screen-reader behavior is verified from static code inspection or automated DOM checks; name a tested browser + AT pair or mark those checks `manual-required`.

## Composition and boundaries

- [`feature-design`](../product/feature-design.md) owns designing new feature flows and upfront accessibility requirements before build;
- [`pr-images`](pr-images.md) owns capturing and attaching visual PR evidence;
- [`verification-before-completion`](verification-before-completion.md) owns broad final completion claims after remediation.

## Attribution and design basis

This original skill was created from the [2026-12 preferred source sweep](../research/2026-12-09-source-repos-sweep.md), informed primarily by [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) (`57d90c8b288b`, `skills/accessibility-engineering` and `references/accessibility-checklist.md`), with supporting contrast/motion checks from [`garrytan/gstack`](https://github.com/garrytan/gstack) (`2457eab6ce7e`). No upstream skill file or script is vendored. See the [skill instructions](../../skills/engineering/accessibility-engineering/SKILL.md) and [WCAG 2.2 checklist](../../skills/engineering/accessibility-engineering/references/WCAG-2.2-CHECKLIST.md).

The [2026-12-21 source sweep](../research/2026-12-21-source-repos-sweep.md) adds a widget, live-region, and structure checklist from wshobson/agents' `wcag-audit-patterns`, including which missing attributes are not violations.
