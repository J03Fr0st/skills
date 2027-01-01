---
name: feature-feel
description: "Judge and improve how a feature feels to use: quick or sluggish, effortless or tedious, steady or jumpy, forgiving or stressful. Use when a working feature, flow, prototype, or CLI feels off, slow, clunky, annoying, janky, or unfinished; when asked whether something feels good, to polish or dogfood the experience, or to make it feel better; and when building an interaction that needs a feel target. Deciding what a new feature does and its states belongs to feature-design; a usability review of structure, wording, and navigation, or of a competitor, belongs to product-research; WCAG conformance belongs to accessibility-engineering. Creating a visual style is outside scope."
---

# Feature feel

Feel is what repeated use leaves behind: whether the feature answered at once, asked for no more than it needed, stayed where the user left it, and was safe to get wrong. It comes from behaviour over time, so judge it by using the feature, in motion, more than once. A screenshot or a source file shows how a feature looks or is built, not how it feels.

You do not feel anything, and an agent finishes tasks more smoothly than people do, so "that was easy" from you is not evidence. Your evidence is what you can count and observe: milliseconds, inputs, interruptions, things that moved, work that was lost. Whether it feels good is for a person to confirm.

## Choose the mode

- **Assess** ("does this feel good?", "what feels off?"): steps 1 to 3, then report. Leave the code unchanged.
- **Improve** ("make it feel better", "fix the sluggish menu"): all steps.
- **Build** (the interaction does not exist yet): write the feel target in step 1, build against [references/QUALITIES.md](references/QUALITIES.md), then run steps 2 to 5 on the result.

For a single named symptom, scope every step to that symptom and keep the report to a few lines.

## 1. Set the occasion and the feel target

Write down:

- **Occasion**: who uses this, doing what, how many times a day, on what device, and in what state of mind. Frequency changes the answer more than anything else: a flourish that charms once a year is a tax at fifty times a day.
- **Feel target**: one sentence comparing the action to something familiar, with three checkable consequences. "Marking an invoice paid should feel like ticking a box: one input, visible at once, undone the same way."
- **Stakes**: whether the action is routine and reversible, or consequential (money, messages to other people, deletion). Routine actions should nearly disappear. Consequential ones should feel deliberate and certain, which can rightly be slower.

Take these from the product, the request, or an existing design. Otherwise write them as assumptions and continue.

**Complete when:** the occasion, target, and stakes are written, with assumptions marked.

## 2. Use it three times

Run the real feature before reading its code; knowing the implementation hides what is confusing. Use realistic data and content, and a throttled network and CPU when the user's conditions are worse than yours. Use test accounts and reversible records, and stop before any action that reaches other people or spends money.

1. **First time.** At each step: would this person know what to do, see the control, expect it to do that, and see that it worked?
2. **Tenth time.** Repeat the core action quickly, at least five times, by pointer and by keyboard. Look for what returns every time: waits, extra inputs, re-entered information, animation in the way, focus or scroll position lost.
3. **Bad day.** Interrupt it: act twice quickly, go back, reload midway, lose the network, submit something wrong, change your mind.

Keep a **moment log** as you go, one row per moment that was slow, surprising, repeated, or lost something:

| Pass | Moment | What happened (count or measure) | Quality |
| --- | --- | --- | --- |
| Tenth | Save, then edit next row | Focus fell to the page; 4 Tab presses to return | Steady |

In a browser, inject [scripts/feel-probe.js](scripts/feel-probe.js) before the passes and read `feelProbe.report()` after them. It records how soon the page visibly reacted to each input, layout movement, and lost focus. Its header explains use and limits.

When the feature cannot be run, mark the result **partial**, log only what the code, recording, or screenshots prove (a fixed delay, a missing pending state), and name the passes you could not make.

**Complete when:** all three passes are run or named as not run, and every logged moment has a count, a measurement, or a captured observation.

## 3. Diagnose by quality

Read [references/QUALITIES.md](references/QUALITIES.md) and assign each moment to the quality it breaks:

| Quality | The user's question | Broken, it feels |
| --- | --- | --- |
| **Immediate** | Did it hear me? | sluggish, dead |
| **Effortless** | Why must I do this? | tedious, fussy |
| **Steady** | Where did it go? | jumpy, janky |
| **Clear** | What now? | confusing, uncertain |
| **Forgiving** | What if I get it wrong? | tense, punishing |
| **Fitting** | Why is it making a fuss? | loud, cheap, out of place |

Then find the cause, because the obvious fix often treats the wrong one. A menu that feels slow may have a long animation, a debounce, or a real wait behind it, and each needs a different change. Now read the code.

Rank moments by cost to the user multiplied by how often it happens. Move the **worst moment** and the **ending** up: people remember an experience mostly by those two. A preference with no moment behind it goes in a separate "taste" list, or nowhere.

**Complete when:** every moment has a quality, a cause confirmed or marked as suspected, and a rank.

## 4. Improve in this order

1. **Remove.** Drop the step, question, confirmation, wait, or animation.
2. **Respond.** Acknowledge every input at once; show real progress for real waits.
3. **Steady.** Hold layout, focus, scroll, selection, and typed input in place.
4. **Forgive.** Add undo, keep work through errors, accept loose input.
5. **Express.** Only now add motion, sound, or celebration, and only at rare or meaningful moments.

The order matters because expression laid over friction draws attention to the friction. Make the smallest change that removes the moment, using the product's own components, tokens, and motion values. Speed must stay truthful: a consequential action shows as pending until the system confirms it, and no progress is faked.

When a fix changes what the feature does, or two fixes compete, present the choice instead of making it.

**Complete when:** each fixed moment names its change, and each unfixed one says why.

## 5. Use it again

Repeat the pass where each moment occurred, under the same conditions, and put before and after side by side. Run the tenth-time pass on the whole feature again, since a local fix can add a new interruption. Check keyboard use and reduced motion for anything that moves.

Then offer the five-minute check in [references/HUMAN-CHECK.md](references/HUMAN-CHECK.md), filled in for this feature. Until a person has run it, say the friction is reduced, not that the feature feels good.

**Complete when:** every fix has a before and after under matching conditions, and the human check is offered or its result recorded.

## Report

1. **Verdict** against the feel target in one or two sentences, with full or partial coverage.
2. **Moments**, ranked: what happened with its number, quality, cause, and change made or proposed.
3. **Keep**: what already feels right, so a later change does not remove it.
4. **Not checked**: passes, devices, and conditions missed, and the human check.

No overall score; a number would claim a precision this method lacks. If every pass was clean, say so and stop.

Hand on what belongs elsewhere: a missing flow or state to `feature-design`, a structural usability problem to `product-research`, an accessibility failure to `accessibility-engineering`, competing interactions to `prototype`, and a defect with an unknown cause to `diagnosing-bugs`.
