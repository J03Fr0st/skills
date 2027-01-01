# When can the person continue?

Follow-up to [the initial review](2027-01-01-feature-feel.md) and [PR #116](https://github.com/J03Fr0st/skills/pull/116). The original qualities guide already separated initial reaction from usable results. The main workflow left that distinction optional, and the probe could make an unrelated update look like feedback.

## Paired checks in headless Chromium

I loaded the same [expense fixture](../../skills/product/feature-feel/evals/fixtures/expense-list.html) in fresh pages using its HTML, first with the probe from 024655f and then with this revision. These are local samples, not performance budgets.

| Scenario | Original | Revised |
| --- | --- | --- |
| Focus the first Approve button and press Enter. A one-off keydown listener changes text outside the list after 40 ms. The handler waits 700 ms before rebuilding the list. | 41 ms | 704 ms with `feelProbe.watch(document.querySelector('#list'))` |
| Check focus after that rebuild | Lost | Lost |
| Starting with focus on the body, prevent default on pointerdown on the next button and mutate a body attribute. Check at 180 ms, before approval completes. | Lost, despite no control gaining focus | No loss |

The improvement in the first row comes from choosing the relevant region. The default still watches the whole document. A clock inside the region can still fool it. A second run gave 62 and 704 ms. Neither run establishes when a person saw a change.

The [standalone regression check](../../skills/product/feature-feel/evals/fixtures/probe-check.html) passed in Chromium with the local script inlined. It covers unrelated activity, the watched update, sustained and transient focus loss, label and key redaction, reset and stop. To repeat, serve the skill directory and open the fixture in a foreground tab. The result should read PASS.

## Evidence and decisions

- [MDN on requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) places the callback before repaint. [web.dev on INP](https://web.dev/articles/optimize-inp) distinguishes input delay, processing and presentation. A DOM signal cannot certify visibility or completion. Try the next action and inspect the final outcome separately.
- [W3C APG on keyboard interfaces](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) describes focus falling back to the body after removing a focused item. Track actual focus and check where the next keystroke goes. The 100 ms grace interval is a heuristic.
- A lost reply and a late search response can both leave a fast interface in the wrong state. Test the order of completion and preserve uncertainty about a write until the record is checked. The priority rule is a design judgement.

## Preferred sources

Reviewed against [the shortlist](../source-repos.md). Revisions and relevant areas consulted for this follow-up follow.

| Repository and revision | Influence |
| --- | --- |
| mattpocock/skills 558baad, prototype | Keep competing designs separate from checking one causal hypothesis. |
| cursor/plugins 6806285, pstack experience-first | Trace feedback and errors around the core action. |
| EveryInc/compound-engineering-plugin 8a3dd33, ce-dogfood | Follow the journey past the first response. |
| garrytan/gstack 1be97c9, QA deadlines | Tool timeouts serve a different purpose from interaction timings. |
| addyosmani/agent-skills abeb209, performance-optimization | Measure the original symptom before changing a factor. |
| obra/superpowers 522986d, verification-before-completion | Recheck the final state before claiming success. |
| anthropics/skills 719bc4d, skill-creator | Added counterexample prompts with observable expectations. |
| wshobson/agents 6bd8827, interaction-design | Distinguish loading feedback from useful results. |
| affaan-m/ECC e9d7b7f, make-interfaces-feel-better | Keep focus and loading states in scope, omit styling recipes. |
| nahid-sparktales/agent-dispatcher 564c3f0, motion-design | Try interrupting the transition. |
| testdouble/han 46e5499, evidence | Separate observation from suspected cause. |

The original scope decisions still apply to 100x-engineer-skill, trailofbits/skills, tstack, last30days-skill, ponytail and humanlayer/skills. Formal delivery, security, PR automation, trend searches and code simplification do not answer this browser measurement question. These six were not re-reviewed.

No Firefox, Safari, human usability session or independent paired model runs were performed. The browser comparisons test instrumentation. The [six evals](../../skills/product/feature-feel/evals/evals.json) specify expected agent behaviour, which remains unverified.
