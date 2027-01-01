# Feature feel skill research

## Freshness fingerprint

Retrieved 2027-01-01. Repositories were read from shallow clones at these revisions.

| Source | Revision | Monitored paths |
| --- | --- | --- |
| [`mattpocock/skills`](https://github.com/mattpocock/skills) | `558baad362af` | `skills/engineering/prototype/` |
| [`cursor/plugins`](https://github.com/cursor/plugins) | `6806285baa69` | `pstack/skills/principle-experience-first/` |
| [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `8a3dd33352e8` | `skills/ce-polish/`, `skills/ce-dogfood/` |
| [`garrytan/gstack`](https://github.com/garrytan/gstack) | `1be97c98de91` | `plan-design-review/`, `design-motion/`, `devex-review/` |
| [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `abeb209c43eb` | `skills/frontend-ui-engineering/`, `skills/performance-optimization/` |
| [`obra/superpowers`](https://github.com/obra/superpowers) | `522986dabe61` | `skills/` |
| [`anthropics/skills`](https://github.com/anthropics/skills) | `719bc4d77075` | `skills/frontend-design/` |
| [`wshobson/agents`](https://github.com/wshobson/agents) | `6bd882757248` | `plugins/*/skills/interaction-design/` |
| [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) | `9b1c8be5fb27` | `skills/` |
| [`trailofbits/skills`](https://github.com/trailofbits/skills) | `c8b882174a4a` | `plugins/` |
| [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) | `b4260d887cf2` | `skills/` |
| [`affaan-m/ECC`](https://github.com/affaan-m/ECC/tree/main/skills) | `e9d7b7fea1f1` | `skills/make-interfaces-feel-better/`, `skills/taste/` |
| [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `skills/design/ui-audit/`, `skills/design/motion-design/` |
| [`testdouble/han`](https://github.com/testdouble/han) | `46e5499d0769` | `han-core/agents/user-experience-designer.md` |
| [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | `9b89f81a79a0` | repository tree |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `c01848810e99` | `skills/` |
| [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `plugins/` |
| [`jakubkrehel/make-interfaces-feel-better`](https://github.com/jakubkrehel/make-interfaces-feel-better) | `120bddc4ccd0` | `skills/make-interfaces-feel-better/` |
| [`emilkowalski/skills`](https://github.com/emilkowalski/skills) | `3ee2f065beba` | `skills/emil-design-eng/`, `skills/apple-design/` |
| [`mastepanoski/claude-skills`](https://github.com/mastepanoski/claude-skills) | `ac3023830834` | `skills/cognitive-walkthrough/` |
| [`tokenrollai/motocortex`](https://github.com/tokenrollai/motocortex) | `afe6f3bcf40d` | `skills/product-dogfood/` |

## Scope and conclusion

Questions: what makes a feature feel good to use, which skills already address it, and what should a local skill do?

Conclusion: add `feature-feel` to the `product` bucket. Existing skills mostly fall into two groups. Craft skills tune how interface details look and move. Audit skills look for usability faults in a walk through the interface. Few judge one feature across repeated use, and none of those read asks for a feel target first. The local skill fills that gap: set a target, use the feature for the first time, the tenth time, and on a bad day, log moments with measurements, diagnose them against six qualities, remove friction before adding polish, and hand the final judgement to a person.

It stays separate from two local neighbours. `feature-design` settles behaviour before building. `product-research` reviews structure, wording, and navigation. Both now route feel questions here.

## What good feel consists of

| Finding | Source | Effect on the skill |
| --- | --- | --- |
| About 0.1 s preserves the sense of direct manipulation, 1 s preserves flow, and 10 s is the limit of attention. | [NN/g, time scales in UX](https://www.nngroup.com/articles/powers-of-10-time-scales-in-ux/) | The **Immediate** table |
| INP is good at or below 200 ms at the 75th percentile. It measures time to the next paint, not later network or asynchronous updates. | [web.dev, INP](https://web.dev/articles/inp) | INP alone misses slow results, so the probe times the first visible change |
| Frequent actions should skip animation; gestures should respond immediately; motion should show where things come from. The author says the claim about "fidgetability" has no scientific support. | [Freiberg, Invisible Details of Interaction Design](https://rauno.me/craft/interaction-design) | Frequency sits in step 1; motion rules under **Steady**; fidgetability left out |
| Polish succeeds when it goes unnoticed. | [Ström-Awn, The Paradox of Polish](https://buttondown.com/mattstromawn/archive/the-paradox-of-polish/) | Routine actions should "nearly disappear" |
| Game feel divides into tuning, amplifying, and supporting the player's intent. Medium and high feedback beat both none and extreme, in a study the survey cites. | [Pichlmair and Johansen, Designing Game Feel](https://arxiv.org/pdf/2011.09201) | "Read intent" under **Effortless**; moderate feedback under **Fitting** |
| Routine, repeated actions deserve feel work as much as milestones do. | [Not Boring, The Art of Game Feel](https://notbor.ing/words/the-most-satisfying-checkbox) | The tenth-time pass. Its advice to add wind-up is limited here to rare moments |
| People remember an experience mainly by its peak and its end. | [Laws of UX, Peak-End Rule](https://lawsofux.com/peak-end-rule/index.md) | The worst moment and the ending are ranked higher |
| Four questions expose first-use problems: will users try, notice, associate, and see progress? | [NN/g, Cognitive Walkthroughs](https://www.nngroup.com/articles/cognitive-walkthroughs/) | The first-time pass |
| Visible effort can make a slower result be valued more than an instant one. | [Buell and Norton, The Labor Illusion](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.1110.1376) | Show real work during real waits. Artificial delay is rejected as dishonest |
| SUS and UMUX-LITE track practical quality and do not capture enjoyment; UEQ-S covers both. | [Schrepp et al., 2023](https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUX_Schrepp_Feb2023_updated.pdf) | The human check separates ease from enjoyment |
| The Single Ease Question averages about 5.5 of 7; ask why below 5. | [MeasuringU, SEQ](https://measuringu.com/?p=140) | Wording and benchmark in the human check |

## What an agent can and cannot judge

- In two app evaluations, GPT-4 found 73% and 77% of known usability issues, more than five experts combined. It was weaker on problems spanning several screens and reported many non-issues ([Synthetic Heuristic Evaluation](https://arxiv.org/html/2507.02306v1)).
- Models doing cognitive walkthroughs completed more tasks, took more optimal paths, and noticed fewer failure points than people ([Synthetic Cognitive Walkthrough](https://arxiv.org/abs/2512.03568v1)).
- Across 12 first-click tests, synthetic click patterns differed significantly from real ones in 53% of tasks. Synthetic comments were more generic and positive, and detailed personas did not help significantly ([What Would GPT Click](https://arxiv.org/pdf/2605.18302)).
- UXBench ties findings to observed interaction events and makes the judge exercise controls and error paths before reporting ([UXBench](https://arxiv.org/pdf/2606.16262)).

Effect: the skill requires a count, measurement, or observation for each moment, forces the bad-day pass, gives no overall score, drops persona role-play as evidence, and does not claim a feature feels good until a person has checked.

## Existing skills compared

| Skill | What it does well | Gap for this purpose |
| --- | --- | --- |
| `make-interfaces-feel-better` (MIT) | Starts from "the moment that feels wrong"; follows an action through every state; keeps targets still; checks tempting fixes first | Interface details rather than the whole feature's effort, recovery, or ending |
| `emil-design-eng`, `apple-design` (MIT) | Gate animation by frequency and purpose; interruptible motion; respond on press | Mostly motion and gesture implementation for the web |
| `product-dogfood` (no licence file found at the repository root) | Uses the product before reading code; separates learning cost from friction that returns | Whole-product critique; no feel target or measurement tool |
| `cognitive-walkthrough` (MIT) | Four questions per step; warns against invented percentages | First use only |
| [`ux-audit`](https://tessl.io/registry/skills/github/jezweb/claude-skills/ux-audit) (read from its listing) | Interaction required before a verdict; stress scenarios | A large release audit with hard gates |
| [`ux-friction-analyzer`](https://skillselion.com/skills/erichowens/some_claude_skills/ux-friction-analyzer) (read from its listing) | Maps paths and friction | Scores and probabilities are estimated by the analyst |

Ideas were adapted in original wording. No skill text, code, or template was copied.

## Preferred repository dispositions

1. **`mattpocock/skills`** - `prototype` treats "does this feel right?" as a question to settle with throwaway code. Influence: competing interactions go to the local `prototype`.
2. **`cursor/plugins`** - `principle-experience-first` favours fewer, better features, a tight core loop, and prototypes, and counts API users as users. Influence: removal comes first, and interfaces without a screen are covered.
3. **`EveryInc/compound-engineering-plugin`** - `ce-polish` lets a person drive live polish; `ce-dogfood` judges experience as well as correctness and records "paper cuts" that pass functional tests. Influence: a human has the final say, and moments need not be bugs. Autonomous commits and persona walks are not adopted.
4. **`garrytan/gstack`** - `plan-design-review` traces each judgement to a broken principle and treats confusion as draining goodwill. Influence: every moment maps to a quality. Scoring and telemetry are not adopted.
5. **`addyosmani/agent-skills`** - `performance-optimization` starts from symptoms such as "interaction feels sluggish" and guards the metric users feel. Influence: diagnose the cause before shortening anything.
6. **`obra/superpowers`** - no skill on experience or interaction quality. Not applicable.
7. **`anthropics/skills`** - `frontend-design` owns visual direction, which this skill excludes. Boundary only.
8. **`wshobson/agents`** - `interaction-design` offers motion timings and component code. Influence: purposeful motion. Its snippets and its spring and hover-scale examples are not adopted.
9. **`DeadInternetStudios/100x-engineer-skill`** - delivery and judging workflows, none about feel. Not applicable.
10. **`trailofbits/skills`** - security and testing plugins. Not applicable.
11. **`t3dotgg/tstack`** - pull request and delivery workflows. Not applicable.
12. **`affaan-m/ECC`** - carries its own `make-interfaces-feel-better` with styling recipes; `taste` covers video direction. Influence: confirmed that visual recipes belong outside this skill.
13. **`nahid-sparktales/agent-dispatcher`** - `ui-audit` already shaped the local UX review; `motion-design` separates a slow animation from the wait behind it and gives each motion a job. Influence: step 3's cause check and the motion rule under **Steady**.
14. **`testdouble/han`** - the UX designer agent rejects findings without a location, principle, and user impact, and names "invented user" as an anti-pattern. Influence: preferences without a moment go in a separate list.
15. **`mvanhorn/last30days-skill`** - a recent-discussion research tool. Not applicable; not run, since the question rests on established practice.
16. **`DietrichGebert/ponytail`** - code minimalism skills. Not applicable.
17. **`humanlayer/skills`** - agent loops and pull request visuals. Not applicable.

## Validation

- `feel-probe.js` was run in Chromium against `evals/fixtures/expense-list.html`, which has planted faults. It reported 703 ms and 702 ms before any reaction to Approve (the planted delay is 700 ms), lost focus after both approvals, and layout movement. On a small control page it reported a 12 ms reaction, a null for a button that does nothing, and no lost focus when the page restored focus within 100 ms.
- Firefox and Safari were not tested.
- The four evals are written but paired runs with and without the skill have not been done, so there is no evidence yet that the skill changes agent behaviour.

## Limitations

- Web pages were read through extracted summaries rather than in full, and the labor illusion source is an abstract only.
- The six qualities are a synthesis for practical use, not a validated scale.
- Response-time limits are general guidance, not thresholds for a particular product or audience.
- Skill listings other than the cloned repositories may differ from their source.
