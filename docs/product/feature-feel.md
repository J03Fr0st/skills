# Feature feel

Use `feature-feel` when a feature works but feels slow, clunky, jumpy, or unfinished, or when you want to know whether it feels good before shipping. It is model-invoked.

The result is a short list of the moments that spoil the experience, each with a measurement or observation, its cause, and a fix. If you ask for improvements, it makes the changes and shows before and after.

## How it works

1. It writes down who uses the feature and how often, and a one-sentence **feel target**, such as "marking an invoice paid should feel like ticking a box".
2. It uses the feature three times: as a **first-time** user, for the **tenth time** in a row, and on a **bad day** with double clicks, errors, and a lost connection.
3. It sorts each rough moment into one of six qualities: immediate, effortless, steady, clear, forgiving, and fitting. It then finds the cause and ranks by cost and frequency.
4. It improves in a fixed order: remove, respond, steady, forgive, and only then express with motion or celebration.
5. It repeats the same passes and gives you a five-minute check to run with a real person.

An agent cannot feel an interface, and studies show that simulated users get through tasks more easily than people do. The skill therefore reports what it counted and leaves "this feels good" to a person.

## Example

"Approving expenses feels clunky. Make it feel better."

Expect findings such as "nothing visible happens for 700 ms after Approve" and "keyboard focus is lost after every approval", fixes for those first, and a suggestion to drop a celebratory message that appears forty times a morning.

## Measuring in a browser

[`feel-probe.js`](../../skills/product/feature-feel/scripts/feel-probe.js) runs inside the page and records how long each input took to produce a visible reaction, how much the layout moved, and whether focus was lost. It stores no typed text and sends nothing. Layout movement is measured only in Chromium browsers.

## Composition and design basis

`feature-design` decides what a feature does before it is built. `product-research` reviews structure, wording, and navigation, and looks at competitors. `accessibility-engineering` covers WCAG conformance. `feature-feel` covers what using the finished interaction is like, again and again.

The [feature feel research](../research/2027-01-01-feature-feel.md) records the UX evidence, the existing skills compared, and all seventeen preferred repositories. No upstream skill file is vendored.
