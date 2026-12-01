# Product research skill research

## Freshness fingerprint

Retrieved 2026-12-01. Repository revisions are the `HEAD` commit at retrieval.

| Source | Revision or date | Monitored paths or URLs |
| --- | --- | --- |
| [`mattpocock/skills`](https://github.com/mattpocock/skills) | `fe3b143d813e` | `skills/engineering/research/`, `skills/productivity/grilling/` |
| [`obra/superpowers`](https://github.com/obra/superpowers) | `22f0b463e7a5` | `skills/brainstorming/` |
| [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | `skills/accessibility-engineering/`, `skills/interview-me/` |
| [`cursor/plugins`](https://github.com/cursor/plugins) | `eb55343ae3a4` | `pstack/skills/principle-exhaust-the-design-space/` |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `ebd8654c2c62` | `skills/` |
| [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | `28fc8d4f40f8` (installed 4.6.0) | engine run outputs below |
| [`anthropics/skills`](https://github.com/anthropics/skills) | `e4bb5d960d87` | `skills/frontend-design/`, `skills/canvas-design/` |
| [`trailofbits/skills`](https://github.com/trailofbits/skills) | `149d7b21f406` | `plugins/` listing |
| [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `fee989473c03` | `skills/ce-product-pulse/`, `skills/ce-ideate/` |
| [`garrytan/gstack`](https://github.com/garrytan/gstack) | `1be3d56d091b` | `office-hours/`, `design-review/`, `plan-design-review/` |
| [`affaan-m/ECC`](https://github.com/affaan-m/ECC/tree/main/skills) | `4adeee6732a1` | `.agents/skills/market-research/`, `.agents/skills/competitive-platform-analysis/`, `.agents/skills/product-capability/` |
| [`wshobson/agents`](https://github.com/wshobson/agents) | `c96b5f6552db` | `plugins/startup-business-analyst/skills/competitive-landscape/`, `plugins/multi-platform-apps/agents/ui-ux-designer.md`, `plugins/accessibility-compliance/` |
| [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `skills/product/product-discovery/`, `skills/knowledge/competitive-analysis/`, `skills/design/ui-audit/` |
| [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `plugins/design-control-loop/` |
| [`testdouble/han`](https://github.com/testdouble/han) | `abba73a77352` | `han-core/agents/user-experience-designer.md` |
| last30days run: product research skills | 2026-11-01 to 2026-12-01 | `~/Documents/Last30Days/ai-agent-skills-for-product-research-and-competitive-analysis-raw-v3.md` |
| last30days run: UX and product design practice | 2026-11-01 to 2026-12-01 | `~/Documents/Last30Days/ux-and-product-design-best-practices-raw-v3.md` |

## Scope and conclusion

Question: what should a model-invoked skill do when asked to research a product space (what already exists, competitors, customers) and to apply UX practice to a product or plan?

Conclusion: add one skill, `product-research`, in a new `product` bucket. It frames the decision first, routes to one or more of three branches (landscape, customer evidence, UX review), grades every claim by provenance, and ends with a decision brief that names its flip condition and the cheapest next check. The existing `research` skill keeps technical questions; outward-facing steps (contacting users, signing up for trials, publishing comparisons) are drafted and paused for approval.

## Evidence and citations

### Community and web signal (secondary, single-window)

- Dozens of narrow competitive-analysis and market-research skills exist; most are directory listings without tests. The best-specified one, deanpeters' [`competitive-research-snapshot`](https://www.skills.sh/deanpeters/product-manager-skills/competitive-research-snapshot), asks at most three framing questions, labels facts versus inferences, cites real URLs, and emits a stable schema. Trust: secondary (directory mirror); the repo file was not inspected.
- A hands-on comparison of ten competitor-analysis skills ranked accuracy and short decision-ready reports highest and found several skills silently depend on paid scraping services ([Growth Method](https://growthmethod.com/competitor-analysis-skills/)). Trust: secondary, single-source.
- Deep-research agents fabricate URLs more often than search-augmented chat ([arXiv 2604.03173](https://arxiv.org/html/2604.03173v1)), and business-research citations often point to real but non-supporting sources ([BizSage, arXiv 2609.22235](https://arxiv.org/pdf/2609.22235)). Trust: primary research, not reproduced here. Influence: claim-level citation check, not link-existence checks.
- r/ProductManagement practitioners report AI analysis saves weeks when skills make it reliable, and that AI-drafted artefacts often need correction by someone who knows the material. Trust: reported, low engagement.
- Continuous discovery guidance converges on weekly customer touchpoints run by the PM, designer, and engineer together, and on matching prototype fidelity to the question ([ideaplan](https://www.ideaplan.io/guides/product-discovery-guide), [makeitnice](https://makeitnice.de/en/guides/product-discovery/)). Trust: secondary vendor guides.
- The month's concrete interaction debate: show consequential actions as pending until confirmed rather than optimistically ([romshark](https://romshark.github.io/ux-immediate-intent/), with pushback on [Lobsters](https://lobste.rs/s/brcqm7/optimistic_update_vs_immediate_intent)). Influence: the UX review's feedback lens names the distinction.

### Preferred repository dispositions

1. **`mattpocock/skills`** - `research` (primary-source investigation saved as Markdown) and `grilling`. Influence: the brief is saved under the repository's convention only when requested; framing ambiguity hands to the local `grilling`. No product or UX skill exists there.
2. **`obra/superpowers`** - `brainstorming` reads available context before asking and asks one question at a time. Influence: framing reads what the request and repository already answer before asking, and caps questions.
3. **`addyosmani/agent-skills`** - `accessibility-engineering` separates new-UI construction from WCAG auditing and pins its tools; `interview-me` separates want from should-want. Influence: the UX review runs accessibility basics only and names a conformance audit as separate work.
4. **`cursor/plugins`** - pstack `principle-exhaust-the-design-space`: build two or three competing prototypes for a novel interaction. Influence: the UX plan branch recommends competing low-fidelity options for unprecedented interactions.
5. **`DietrichGebert/ponytail`** - skills cover audit, debt, gain, and review of codebases. Not applicable: no product or UX research content.
6. **`mvanhorn/last30days-skill`** - used to gather the community evidence above. Influence: the customer-evidence branch delegates recent community signal to `last30days` when installed and treats partial, rate-limited, or unconfigured sources as incomplete coverage, never as silence.
7. **`anthropics/skills`** - `frontend-design` owns visual direction for new UI. Influence: boundary only; creating a new visual direction is out of scope.
8. **`trailofbits/skills`** - security, static analysis, and language review plugins. Not applicable.
9. **`EveryInc/compound-engineering-plugin`** - `ce-product-pulse` runs time-windowed reports from configured signals; `ce-ideate` grounds ideas before diverging. Influence: the brief states its window and supports a repeat run that diffs against a prior brief.
10. **`garrytan/gstack`** - `office-hours` six forcing questions (demand reality, status quo, desperate specificity, narrowest wedge, observation, future fit) and anti-sycophancy rules; `plan-design-review` and `design-review` rate and fix design. Influence: the customer-evidence branch's demand questions (status quo, specific person, real versus hypothetical evidence). gstack's telemetry, browser binaries, and auto-fix loops are not adopted.
11. **`affaan-m/ECC`** - `market-research` (every claim sourced, stale data flagged, contrarian evidence, fact versus inference versus recommendation, top-down plus bottom-up sizing) and `competitive-platform-analysis` (positioning brief first, tiers, scoring matrix). Influence: landscape quality gate and market-sizing rules.
12. **`wshobson/agents`** - `competitive-landscape` (positioning maps, Porter, Blue Ocean, pricing matrix) and the `ui-ux-designer` agent. Influence: positioning and pricing rows in the landscape matrix. The framework catalogue is not copied; frameworks are optional lenses, not required output.
13. **`nahid-sparktales/agent-dispatcher`** - `product-discovery` (split solution from problem, named person and occasion, observed/reported/assumed grades, falsifiable load-bearing assumption, never contact users unprompted), `competitive-analysis` (criteria from own constraints before vendor pages, status quo and build options in the set, per-cell provenance, flip condition), and `ui-audit` (render first, walk the primary task, fixed lenses, four-part findings ranked by cost times frequency). Strongest influence on all three branches; wording is original.
14. **`humanlayer/skills`** - `design-control-loop` designs agent control loops. Not applicable beyond its interview-first stance, already covered by item 2.
15. **`testdouble/han`** - `user-experience-designer` agent: answered/assumed/open question log, universal-design sweep, Nielsen heuristics, WCAG sweep, dark-pattern scan. Influence: the UX review records assumptions and open questions, and uses Nielsen's heuristics as a cross-check rather than a mandatory ten-item report.

## Design decisions

- **One skill, three branches.** The three branches share framing, evidence grading, and the brief. Separate skills would triplicate those and add three always-loaded descriptions; the branch references load only when chosen.
- **Evidence grades** combine dispatcher's observed/reported/assumed with competitive-analysis provenance: `observed`, `documented` (first-party docs, pricing, changelog), `reported` (people say so), `vendor claim`, `assumed`. A grade travels with each claim into the brief.
- **Outward-facing actions pause.** Interviews, surveys, community posts, trials needing sign-up or payment, and publishing named-competitor comparisons are drafted and handed to the user.
- **Boundary with `research`.** `research` keeps API, version, and repository questions; its description gains a route to `product-research`.

## Limitations and evidence gaps

- Reddit search was blocked for this network during both last30days runs; Reddit evidence came from a partial fallback index. X and YouTube were not configured. Community findings are directional.
- deanpeters' repository file and the Growth Method test were read through secondary summaries only.
- The skill has authored evals but no paired baseline run yet. Revisit trigger: the first real product-research session, judged with `skill-evolve`.

## Next action

Ship `skills/product/product-research/` with branch references, evals, a docs page, and manifest entries; run paired evals when a session exercises it.
