# Feature feel

Use `feature-feel` when a feature works but feels slow, clunky, jumpy, or unfinished, or when you want to know whether it feels good before shipping. It is model-invoked.

The result is a short list of the moments that spoil the experience, each with a measurement or observation, its cause, and a fix. If you ask for improvements, it makes the changes and shows before and after.

## How it works

1. It writes down who uses the feature and how often, and a one-sentence **feel target**, such as "marking an invoice paid should feel like ticking a box".
2. For a full review it makes three passes: as a **first-time** user, for the **tenth time** in a row, and on a **bad day** with double clicks, errors, and a lost connection.
3. It sorts each rough moment into one of six qualities: immediate, effortless, steady, clear, forgiving, and fitting. It then finds the cause and puts wrong outcomes, blocked tasks and lost work ahead of repeated friction.
4. It improves in a fixed order: remove, respond, steady, forgive, and only then express with motion or celebration.
5. It repeats the same passes and gives you a five-minute check to run with a real person.

An agent cannot feel an interface, and studies show that simulated users get through tasks more easily than people do. The skill therefore reports what it counted and leaves "this feels good" to a person.

## Example

"Approving expenses feels clunky. Make it feel better."

Expect findings such as "nothing visible happens for 700 ms after Approve" and "keyboard focus is lost after every approval", fixes for those first, and a suggestion to drop a celebratory message that appears forty times a morning.

## Measuring in a browser

[`feel-probe.js`](../../skills/product/feature-feel/scripts/feel-probe.js) looks for DOM changes or motion after an input. Use `feelProbe.watch(document.querySelector('#list'))` to exclude a ticking clock outside the list. Focus and layout movement still cover the page. Reports omit labels, IDs and typed text.

A fast signal can come from a hidden change. Check what appeared, when the next action worked and how the operation ended. For example, a menu can appear after 80 ms and still drop the first letter in three of five attempts. Compare typing immediately with typing after the menu settles before blaming the animation.

The [follow-up experiment](../research/feature-feel-response.md) shows how to reproduce a misleading reading.

## Composition and design basis

`feature-design` decides what a feature does before it is built. `product-research` reviews structure, wording, and navigation, and looks at competitors. `accessibility-engineering` covers WCAG conformance. `feature-feel` covers what using the finished interaction is like, again and again.

The [feature feel research](../research/2027-01-01-feature-feel.md) records the UX evidence, the existing skills compared, and all seventeen preferred repositories. No upstream skill file is vendored.
